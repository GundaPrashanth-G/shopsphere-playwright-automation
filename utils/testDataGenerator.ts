export function generateUniqueEmail(prefix: string = 'prashanth') {
    return `${prefix}_${Date.now()}@example.com`;
}