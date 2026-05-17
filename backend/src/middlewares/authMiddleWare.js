const jwt = require("jsonwebtoken")
const UserModel = require("../models/user.model");

const authMiddleWare = async (req, res, next) => {
    try {
        let token = req.cookies.token

        if (!token)
            return res.status(401).json({
                message: "Token not found",
            });

        let decode = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (!decode)
            return res.status(401).json({
                message: "invalid token",
            });

        const user = await UserModel.findById(decode.id)
        if (!user)
            return res.status(404).json({
                message: "User not found",
            });

        req.user = user
        next()
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
}

module.exports = authMiddleWare