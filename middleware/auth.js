const jwt = require('jsonwebtoken');
const auth = (req, res, next) => {
    const authorization = req.headers.authorization
    if (!authorization) {
        return res.status(401).json({
            message: "Authorization token missing"
        });
    }
    const token = authorization.split(' ')[1];
    try {
        const decode = jwt.verify(token, process.env.JWTSECRET);
        res.user = decode;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Authorization token Invalid"
        });
    }
}
module.exports = auth;