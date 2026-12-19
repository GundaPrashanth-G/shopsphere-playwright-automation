const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.join(__dirname, '..');
const RESULTS_FILE = path.join(ROOT, 'test-results', 'results.json');
const OUTPUT_DIR = path.join(ROOT, 'pulse-report');
const HISTORY_FILE = path.join(OUTPUT_DIR, 'history.json');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'index.html');

if (!fs.existsSync(RESULTS_FILE)) {
    console.error('Playwright results.json was not found.');
    process.exit(1);
}

const report = JSON.parse(fs.readFileSync(RESULTS_FILE, 'utf8'));

const tests = [];

function processSuites(suites) {
    for (const suite of suites || []) {
        for (const spec of suite.specs || []) {
            for (const test of spec.tests || []) {
                const results = test.results || [];
                const result = results.length
                    ? results[results.length - 1]
                    : {};

                tests.push({
                    title: spec.title,
                    file: suite.file || '',
                    browser: test.projectName || 'Unknown',
                    status: result.status || 'unknown',
                    duration: result.duration || 0,
                    retries: Math.max(0, results.length - 1),
                    error:
                        result.error?.message ||
                        result.errors?.map(e => e.message).join('\n') ||
                        ''
                });
            }
        }

        processSuites(suite.suites);
    }
}

processSuites(report.suites);

const total = tests.length;
const passed = tests.filter(t => t.status === 'passed').length;
const failed = tests.filter(t =>
    ['failed', 'timedOut', 'interrupted'].includes(t.status)
).length;
const skipped = tests.filter(t => t.status === 'skipped').length;

const duration = report.stats?.duration || 0;
const avgTime = total
    ? tests.reduce((sum, t) => sum + t.duration, 0) / total
    : 0;

const passRate = total
    ? Number(((passed / total) * 100).toFixed(1))
    : 0;

const retries = tests.reduce((sum, t) => sum + t.retries, 0);

const browserSummary = {};
const moduleSummary = {};

for (const test of tests) {
    if (!browserSummary[test.browser]) {
        browserSummary[test.browser] = {
            total: 0, passed: 0, failed: 0, skipped: 0
        };
    }

    const browser = browserSummary[test.browser];
    browser.total++;

    if (test.status === 'passed') browser.passed++;
    else if (test.status === 'skipped') browser.skipped++;
    else if (['failed', 'timedOut', 'interrupted'].includes(test.status)) {
        browser.failed++;
    }

    const module = path.basename(test.file || 'Other');

    if (!moduleSummary[module]) {
        moduleSummary[module] = {
            total: 0, passed: 0, failed: 0, skipped: 0
        };
    }

    const item = moduleSummary[module];
    item.total++;

    if (test.status === 'passed') item.passed++;
    else if (test.status === 'skipped') item.skipped++;
    else if (['failed', 'timedOut', 'interrupted'].includes(test.status)) {
        item.failed++;
    }
}

// Save historical execution data.
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

let history = [];

if (fs.existsSync(HISTORY_FILE)) {
    try {
        history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    } catch {
        history = [];
    }
}

const run = {
    date: new Date().toISOString(),
    total,
    passed,
    failed,
    skipped,
    passRate,
    duration
};

history.push(run);

// Retain the latest 30 executions.
history = history.slice(-30);

fs.writeFileSync(
    HISTORY_FILE,
    JSON.stringify(history, null, 2)
);

// Prepare chart data.
const chartData = JSON.stringify({
    history,
    browserSummary,
    moduleSummary,
    tests
}).replace(/</g, '\\u003c');

const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[char]));

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>ShopSphere Pulse Report</title>

<style>
:root {
    --bg: #09090d;
    --panel: #121219;
    --panel2: #171720;
    --border: #292936;
    --purple: #a855f7;
    --purple2: #7c3aed;
    --green: #22c55e;
    --red: #ef4444;
    --yellow: #eab308;
    --text: #f4f4f5;
    --muted: #9292a3;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, Segoe UI, Arial, sans-serif;
}

header {
    height: 68px;
    padding: 0 30px;
    background: #050507;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 5;
}

.logo {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -.7px;
}

.logo span {
    color: var(--purple);
}

nav {
    display: flex;
    gap: 25px;
    color: #b7b7c5;
    font-size: 12px;
}

nav a {
    color: inherit;
    text-decoration: none;
}

nav a:hover {
    color: var(--purple);
}

.run-date {
    color: var(--muted);
    font-size: 12px;
    text-align: right;
}

main {
    max-width: 1600px;
    margin: auto;
    padding: 24px;
}

.welcome {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
}

.welcome h2 {
    margin: 0 0 6px;
    font-size: 22px;
}

.welcome p {
    margin: 0;
    color: var(--muted);
    font-size: 13px;
}

.pill {
    background: #21152e;
    color: #d8b4fe;
    border: 1px solid #593080;
    padding: 10px 15px;
    border-radius: 8px;
    font-size: 12px;
}

.metrics {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 14px;
    margin-bottom: 16px;
}

.card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 11px;
    padding: 18px;
    min-width: 0;
}

.metric-label {
    color: var(--muted);
    font-size: 12px;
}

.metric-value {
    font-size: 29px;
    font-weight: 750;
    margin-top: 13px;
}

.green { color: var(--green); }
.red { color: var(--red); }
.yellow { color: var(--yellow); }
.purple { color: var(--purple); }

.metric-note {
    color: var(--muted);
    font-size: 11px;
    margin-top: 7px;
}

.grid {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 15px;
    margin-bottom: 15px;
}

.section-title {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 17px;
}

.chart {
    width: 100%;
    height: 270px;
    display: block;
}

.trend-card {
    min-height: 340px;
}

.failure-item {
    background: #0b0b10;
    border: 1px solid #28232e;
    border-left: 3px solid var(--red);
    padding: 14px;
    margin-bottom: 10px;
    border-radius: 7px;
}

.failure-item strong {
    display: block;
    color: #fca5a5;
    font-size: 12px;
    overflow-wrap: anywhere;
}

.failure-item p {
    margin: 7px 0 0;
    color: var(--muted);
    font-size: 11px;
}

.analytics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    margin-bottom: 15px;
}

.donut-layout {
    display: flex;
    justify-content: space-around;
    align-items: center;
    gap: 20px;
    min-height: 230px;
}

.donut {
    width: 165px;
    height: 165px;
    border-radius: 50%;
    position: relative;
    flex-shrink: 0;
}

.donut::after {
    content: "";
    position: absolute;
    inset: 28px;
    background: var(--panel);
    border-radius: 50%;
}

.donut-center {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    font-size: 24px;
    font-weight: bold;
}

.donut-center small {
    font-size: 10px;
    color: var(--muted);
    font-weight: normal;
}

.legend {
    display: grid;
    gap: 14px;
    font-size: 12px;
    color: var(--muted);
}

.legend span {
    display: flex;
    gap: 8px;
    align-items: center;
}

.dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    display: inline-block;
}

.bar-row {
    margin: 16px 0;
}

.bar-heading {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    margin-bottom: 7px;
}

.bar-track {
    background: #292936;
    height: 9px;
    border-radius: 10px;
    overflow: hidden;
}

.bar-fill {
    height: 100%;
    background: linear-gradient(90deg, #7c3aed, #c084fc);
    border-radius: 10px;
}

table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
}

th {
    color: var(--muted);
    font-weight: 500;
    text-align: left;
    background: #0b0b10;
}

th, td {
    padding: 13px 10px;
    border-bottom: 1px solid var(--border);
}

tbody tr:hover {
    background: #1b1723;
}

.status {
    border-radius: 20px;
    padding: 5px 9px;
    font-size: 10px;
    font-weight: bold;
}

.status.passed {
    background: #123321;
    color: #86efac;
}

.status.failed {
    background: #3b171b;
    color: #fca5a5;
}

.status.skipped {
    background: #3b3012;
    color: #fde68a;
}

.toolbar {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 15px;
}

input, select, button {
    background: #0a0a10;
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 6px;
    padding: 9px 11px;
}

button {
    cursor: pointer;
}

button:hover {
    border-color: var(--purple);
    color: #d8b4fe;
}

.heatmap {
    display: grid;
    grid-template-columns: repeat(15, minmax(12px, 1fr));
    gap: 7px;
    margin-top: 18px;
}

.heat {
    height: 23px;
    background: #272331;
    border-radius: 4px;
    border: 1px solid #383044;
}

.heat.level1 { background: #49316c; }
.heat.level2 { background: #7541a5; }
.heat.level3 { background: #a855f7; }
.heat.level4 { background: #c084fc; }

footer {
    text-align: center;
    color: var(--muted);
    font-size: 11px;
    padding: 30px;
}

@media(max-width: 1100px) {
    .metrics {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media(max-width: 750px) {
    header { padding: 15px; }
    nav { display: none; }
    main { padding: 12px; }
    .grid, .analytics { grid-template-columns: 1fr; }
    .metrics { grid-template-columns: repeat(2, 1fr); }
    .donut-layout { flex-direction: column; }
    .welcome { align-items: flex-start; gap: 12px; flex-direction: column; }
}
</style>
</head>

<body>

<header>
    <div class="logo">◈ Shop<span>Sphere</span></div>

    <nav>
        <a href="#dashboard">DASHBOARD</a>
        <a href="#trends">EXECUTION TRENDS</a>
        <a href="#analytics">ANALYTICS</a>
        <a href="#modules">MODULES</a>
        <a href="#tests">TEST RESULTS</a>
    </nav>

    <div class="run-date">
        PLAYWRIGHT AUTOMATION<br>
        ${safe(new Date().toLocaleString())}
    </div>
</header>

<main id="dashboard">

    <div class="welcome">
        <div>
            <h2>Welcome to ShopSphere QA Dashboard</h2>
            <p>Test execution intelligence and automation performance</p>
        </div>

        <div class="pill">● Latest Execution</div>
    </div>

    <section class="metrics">

        <div class="card">
            <div class="metric-label">TOTAL TESTS</div>
            <div class="metric-value">${total}</div>
            <div class="metric-note">Executed test cases</div>
        </div>

        <div class="card">
            <div class="metric-label">PASSED</div>
            <div class="metric-value green">${passed}</div>
            <div class="metric-note">Successful tests</div>
        </div>

        <div class="card">
            <div class="metric-label">FAILED</div>
            <div class="metric-value red">${failed}</div>
            <div class="metric-note">Tests requiring attention</div>
        </div>

        <div class="card">
            <div class="metric-label">SKIPPED</div>
            <div class="metric-value yellow">${skipped}</div>
            <div class="metric-note">Not executed</div>
        </div>

        <div class="card">
            <div class="metric-label">PASS RATE</div>
            <div class="metric-value purple">${passRate}%</div>
            <div class="metric-note">Execution success rate</div>
        </div>

        <div class="card">
            <div class="metric-label">RUN DURATION</div>
            <div class="metric-value">${(duration / 60000).toFixed(1)}m</div>
            <div class="metric-note">Average ${(
                avgTime / 1000
            ).toFixed(2)}s per test</div>
        </div>

    </section>

    <section class="grid" id="trends">

        <div class="card trend-card">
            <div class="section-title">TEST EXECUTION TREND</div>
            <canvas id="trendChart" class="chart"></canvas>
            <p class="metric-note">
                Historical runs saved by this report generator.
            </p>
        </div>

        <div class="card">
            <div class="section-title">FAILURE ANALYSIS</div>
            <div id="failureList"></div>
        </div>

    </section>

    <section class="analytics" id="analytics">

        <div class="card">
            <div class="section-title">OVERALL TEST DISTRIBUTION</div>

            <div class="donut-layout">
                <div class="donut" id="donut">
                    <div class="donut-center">
                        ${passRate}%
                        <small>Passed</small>
                    </div>
                </div>

                <div class="legend">
                    <span><i class="dot" style="background:#22c55e"></i>
                        Passed: ${passed}</span>
                    <span><i class="dot" style="background:#ef4444"></i>
                        Failed: ${failed}</span>
                    <span><i class="dot" style="background:#eab308"></i>
                        Skipped: ${skipped}</span>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="section-title">BROWSER DISTRIBUTION</div>
            <div id="browserBars"></div>
        </div>

    </section>

    <section class="grid" id="modules">

        <div class="card">
            <div class="section-title">MODULE-WISE PERFORMANCE</div>
            <div id="moduleBars"></div>
        </div>

        <div class="card">
            <div class="section-title">EXECUTION INFORMATION</div>

            <table>
                <tbody>
                    <tr><td>Framework</td><td>Playwright</td></tr>
                    <tr><td>Language</td><td>TypeScript / JavaScript</td></tr>
                    <tr><td>Operating System</td><td>${safe(os.platform())}</td></tr>
                    <tr><td>Architecture</td><td>${safe(os.arch())}</td></tr>
                    <tr><td>Node.js</td><td>${safe(process.version)}</td></tr>
                    <tr><td>CPU Cores</td><td>${os.cpus().length}</td></tr>
                    <tr><td>Retry Count</td><td>${retries}</td></tr>
                    <tr><td>History Records</td><td>${history.length}</td></tr>
                </tbody>
            </table>
        </div>

    </section>

    <section class="card" style="margin-bottom:15px">
        <div class="section-title">EXECUTION HISTORY ACTIVITY</div>
        <p class="metric-note">
            Each square represents one saved report generation.
            Purple intensity indicates the pass rate.
        </p>
        <div class="heatmap" id="heatmap"></div>
    </section>

    <section class="card" id="tests">

        <div class="section-title">DETAILED TEST EXECUTION RESULTS</div>

        <div class="toolbar">
            <input id="search" placeholder="Search test cases...">

            <select id="statusFilter">
                <option value="all">All statuses</option>
                <option value="passed">Passed</option>
                <option value="failed">Failed</option>
                <option value="skipped">Skipped</option>
            </select>

            <select id="browserFilter">
                <option value="all">All browsers</option>
            </select>
        </div>

        <div style="overflow-x:auto">
            <table>
                <thead>
                    <tr>
                        <th>TEST CASE</th>
                        <th>MODULE</th>
                        <th>BROWSER</th>
                        <th>STATUS</th>
                        <th>DURATION</th>
                        <th>RETRIES</th>
                    </tr>
                </thead>
                <tbody id="testTable"></tbody>
            </table>
        </div>

    </section>

</main>

<footer>
    ShopSphere QA Automation · Playwright Pulse Report
</footer>

<script>
const data = ${chartData};

const colors = {
    green: '#22c55e',
    red: '#ef4444',
    yellow: '#eab308',
    purple: '#a855f7',
    muted: '#9292a3',
    grid: '#292936'
};

function drawTrend() {
    const canvas = document.getElementById('trendChart');
    const ctx = canvas.getContext('2d');

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);

    const history = data.history;
    const padding = 35;
    const plotWidth = width - padding * 2;
    const plotHeight = height - padding * 2;

    ctx.clearRect(0, 0, width, height);

    for (let value = 0; value <= 100; value += 20) {
        const y = padding + plotHeight * (1 - value / 100);

        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        ctx.fillStyle = colors.muted;
        ctx.font = '10px Arial';
        ctx.fillText(value + '%', 3, y + 3);
    }

    if (!history.length) return;

    const x = index => history.length === 1
        ? width / 2
        : padding + index * plotWidth / (history.length - 1);

    function drawLine(key, color) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;

        history.forEach((item, index) => {
            const y = padding + plotHeight *
                (1 - item[key] / 100);

            if (index === 0) ctx.moveTo(x(index), y);
            else ctx.lineTo(x(index), y);
        });

        ctx.stroke();

        history.forEach((item, index) => {
            const y = padding + plotHeight *
                (1 - item[key] / 100);

            ctx.beginPath();
            ctx.arc(x(index), y, 3, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        });
    }

    drawLine('passRate', colors.purple);

    // Failure percentage is calculated from real execution counts.
    const failures = history.map(item => ({
        ...item,
        failureRate: item.total
            ? item.failed / item.total * 100
            : 0
    }));

    const original = history;
    const maxFailures = failures.map(item => item.failureRate);

    ctx.beginPath();
    ctx.strokeStyle = colors.red;
    ctx.lineWidth = 1.5;

    failures.forEach((item, index) => {
        const y = padding + plotHeight *
            (1 - item.failureRate / 100);

        if (index === 0) ctx.moveTo(x(index), y);
        else ctx.lineTo(x(index), y);
    });

    ctx.stroke();

    history.forEach((item, index) => {
        ctx.fillStyle = colors.muted;
        ctx.font = '9px Arial';

        const label = new Date(item.date).toLocaleDateString(
            undefined,
            { month: 'short', day: 'numeric' }
        );

        ctx.fillText(label, x(index) - 15, height - 8);
    });
}

function renderBars(elementId, items, mode) {
    const container = document.getElementById(elementId);
    const entries = Object.entries(items);

    if (!entries.length) {
        container.innerHTML = '<p class="metric-note">No data available.</p>';
        return;
    }

    container.innerHTML = entries.map(([name, item]) => {
        const value = mode === 'browser'
            ? item.passed
            : item.passed;

        const percentage = item.total
            ? value / item.total * 100
            : 0;

        return \`
            <div class="bar-row">
                <div class="bar-heading">
                    <span>\${escapeHTML(name)}</span>
                    <span>\${item.passed}/\${item.total} passed</span>
                </div>
                <div class="bar-track">
                    <div class="bar-fill"
                        style="width:\${percentage}%"></div>
                </div>
                <div class="metric-note">
                    Failed: \${item.failed} · Skipped: \${item.skipped}
                </div>
            </div>
        \`;
    }).join('');
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function renderFailures() {
    const failures = data.tests.filter(t =>
        ['failed', 'timedOut', 'interrupted'].includes(t.status)
    );

    const container = document.getElementById('failureList');

    if (!failures.length) {
        container.innerHTML =
            '<p class="green">✓ No failed tests in this execution.</p>';
        return;
    }

    container.innerHTML = failures.map(test => \`
        <div class="failure-item">
            <strong>\${escapeHTML(test.title)}</strong>
            <p>\${escapeHTML(test.browser)} · \${escapeHTML(test.file)}</p>
            <p>\${escapeHTML(test.error || 'No error message available')}</p>
        </div>
    \`).join('');
}

function renderHeatmap() {
    const container = document.getElementById('heatmap');

    container.innerHTML = data.history.map(run => {
        const level = run.passRate >= 90 ? 4 :
            run.passRate >= 75 ? 3 :
            run.passRate >= 50 ? 2 :
            run.passRate > 0 ? 1 : 0;

        return \`
            <div class="heat level\${level}"
                title="\${new Date(run.date).toLocaleString()}:
                \${run.passed}/\${run.total} passed"></div>
        \`;
    }).join('');
}

function renderTestTable() {
    const search = document.getElementById('search')
        .value.toLowerCase();

    const status = document.getElementById('statusFilter').value;
    const browser = document.getElementById('browserFilter').value;

    const filtered = data.tests.filter(test => {
        const matchesSearch =
            test.title.toLowerCase().includes(search) ||
            test.file.toLowerCase().includes(search);

        const matchesStatus =
            status === 'all' || test.status === status;

        const matchesBrowser =
            browser === 'all' || test.browser === browser;

        return matchesSearch && matchesStatus && matchesBrowser;
    });

    document.getElementById('testTable').innerHTML =
        filtered.map(test => {
            const statusClass =
                test.status === 'passed' ? 'passed' :
                test.status === 'skipped' ? 'skipped' : 'failed';

            return \`
                <tr>
                    <td>\${escapeHTML(test.title)}</td>
                    <td>\${escapeHTML(test.file)}</td>
                    <td>\${escapeHTML(test.browser)}</td>
                    <td>
                        <span class="status \${statusClass}">
                            \${escapeHTML(test.status)}
                        </span>
                    </td>
                    <td>\${(test.duration / 1000).toFixed(2)}s</td>
                    <td>\${test.retries}</td>
                </tr>
            \`;
        }).join('');

    if (!filtered.length) {
        document.getElementById('testTable').innerHTML =
            '<tr><td colspan="6">No matching test cases.</td></tr>';
    }
}

function renderBrowserFilter() {
    const select = document.getElementById('browserFilter');

    Object.keys(data.browserSummary).forEach(browser => {
        const option = document.createElement('option');
        option.value = browser;
        option.textContent = browser;
        select.appendChild(option);
    });
}

const passed = ${passed};
const failed = ${failed};
const skipped = ${skipped};
const total = ${total};

const passedAngle = total ? passed / total * 360 : 0;
const failedAngle = total ? failed / total * 360 : 0;
const skippedAngle = total ? skipped / total * 360 : 0;

document.getElementById('donut').style.background =
    \`conic-gradient(
        \${colors.green} 0deg \${passedAngle}deg,
        \${colors.red} \${passedAngle}deg \${passedAngle + failedAngle}deg,
        \${colors.yellow} \${passedAngle + failedAngle}deg 360deg
    )\`;

renderBars('browserBars', data.browserSummary, 'browser');
renderBars('moduleBars', data.moduleSummary, 'module');
renderFailures();
renderHeatmap();
renderBrowserFilter();
renderTestTable();
drawTrend();

document.getElementById('search')
    .addEventListener('input', renderTestTable);

document.getElementById('statusFilter')
    .addEventListener('change', renderTestTable);

document.getElementById('browserFilter')
    .addEventListener('change', renderTestTable);

window.addEventListener('resize', drawTrend);
</script>

</body>
</html>`;

fs.writeFileSync(OUTPUT_FILE, html, 'utf8');

console.log('');
console.log('======================================');
console.log('     ShopSphere Pulse Report');
console.log('======================================');
console.log('Total Tests :', total);
console.log('Passed      :', passed);
console.log('Failed      :', failed);
console.log('Skipped     :', skipped);
console.log('Pass Rate   :', passRate + '%');
console.log('History     :', history.length, 'runs');
console.log('');
console.log('Report created:', OUTPUT_FILE);
console.log('======================================');