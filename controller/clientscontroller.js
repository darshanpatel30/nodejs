const user = require('../model/client_account');
const jwt = require('jsonwebtoken');
const authme = async (req, res) => {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1];
    const tokendata = jwt.decode(token)
    if(tokendata.role !== "admin"){
        return res.status(401).json({
            message: "You do not have permision"
        });
    }

    const userData = await user.find();
    if (!userData) {
        return res.status(401).json({
            message: "User Not found"
        });
    }
    return res.status(200).json({
        success: true,
        data: userData
    });
}
module.exports = authme;