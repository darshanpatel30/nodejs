const authRouter = require('express').Router();

const createUser = require('../controller/usercontroller');
const login = require('../controller/login');
const auth = require('../middleware/auth');
const authme = require('../controller/authme');

authRouter.post('/register', createUser);
authRouter.post('/login', login);
authRouter.get('/me/:uid', auth, authme);

module.exports = authRouter;
