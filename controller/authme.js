require('dotenv').config();
const bycrypt = require('bcryptjs');
const user = require('../model/user');
const jwt = require('jsonwebtoken');
const authme = async (req, res) => {

    const uid = req.params.uid;
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1];
    const tokendata = jwt.decode(token)
    if(tokendata.userId != tokendata.uid){
        return res.status(401).json({
            message: "Invalid user"
        });
    }

    const userData = await user.findOne({ '_id': uid });
    if (!userData) {
        return res.status(401).json({
            message: "User No found"
        });
    }
    return res.status(200).json({
        success: true,
        data: userData
    });
}
module.exports = authme;