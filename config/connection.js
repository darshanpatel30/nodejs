require('dotenv').config();
const mongoose = require('mongoose');

const dbconnection = async() => {
    try {
        await mongoose.connect(process.env.DBURL);
        console.log('db connect');
    } catch (error) {
        console.log(error)
    }
}
module.exports = dbconnection;
