const clientRoute = require('express').Router();
const client = require('../controller/clientscontroller');
const auth = require('../middleware/auth');

clientRoute.get('/', auth, client);

module.exports = clientRoute;
