export const loginData = {
    validUser: {
        email: 'PRASHANT@GMAIL.COM',
        password: '1234567890'
    },

    invalidEmail: {
        email: 'invaliduser@gmail.com',
        password: 'Test@123'
    },

    invalidPassword: {
        email: 'PRASHANT@GMAIL.COM',
        password: 'we567gvb3er'
    },

    invalidCredentials: {
        email: 'wronguser@gmail.com',
        password: 'WrongPassword@123'
    },

    emptyCredentials: {
        email: '',
        password: ''
    },

    emptyEmail: {
        email: '',
        password: 'Test@123'
    },

    emptyPassword: {
        email: 'PRASHANT@GMAIL.COM',
        password: ''
    },

    invalidEmailFormat: {
        email: 'PRASHANT@GMAIL.COM',
        password: 'Test@123'
    }
};