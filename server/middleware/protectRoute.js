const jwt = require("jsonwebtoken");
const User = require("../models/User");


const protectRoute = async(req, res, next) => {
    try {
        const token = req.cookies?.jwt;
        if (!token) {
            return res.status(401).json({ error: 'Unauthorized - Please log in' });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        if (!decode) {
            return res.status(401).json({ error: 'Unauthorized - Invalid Token' });
        }

        const user = await User.findById(decode.userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('ProtectRoute Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = protectRoute;
