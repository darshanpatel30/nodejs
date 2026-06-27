const express = require('express');
const app = express();
const helmet = require('helmet');

app.use(helmet());
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
// app.use(urlencoded{extended:true});
const authRouter = require('./router/authrouter');
const clientsroute = require('./router/clientsroute');
app.use('/api/auth', authRouter);
app.use('/api/clients', clientsroute);
// app.get('/', authRouter);
module.exports = app;