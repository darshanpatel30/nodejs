require('dotenv').config();
const bycrypt = require('bcryptjs');
const user = require('./../model/user');
const jwt = require('jsonwebtoken');
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = await user.findOne({ 'email': email, isactive: true }).select('+password');
        if (!userData) {
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }

        const match = await bycrypt.compare(password, userData.password);
        if (!match) {
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }
        const token = jwt.sign({ userId: userData._id,role: userData.role },
            process.env.JWTSECRET,
            { expiresIn: process.env.JSONEXPIRY });

        return res.status(200).json({
            message: "User Login successfull",
            token: token,
            data: { id: userData.id, name: userData.name, email: userData.email, role: userData.role }
        });
    } catch (error) {
        return res.status(401).json({
            message: error.message
        });
    }
}

module.exports = login;