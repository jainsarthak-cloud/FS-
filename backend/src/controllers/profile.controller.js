const UserModel = require("../models/user.model")
const sendToIk = require("../services/storage.service")

const getProfileController = async (req, res) => {
    try {

        const user = await UserModel.findById(req.user.id)
            .select("-password")

        return res.status(200).json({
            message: "Profile fetched successfully",
            user
        })

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })

    }
}

const updateProfileController = async (req, res) => {
    try {
        const { name, email } = req.body
        const user = await UserModel.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        if (!name && !email) {
            return res.status(404).json({
                message: "you can change name and email only"
            })
        }
        if (name) {
            user.name = name
        }
        if (email) {
            user.email = email
        }

        await user.save()
        return res.status(200).json({
            message: "Profile updated successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const changePasswordController = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body

        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const user = await UserModel.findById(req.user.id)
        const isPasswordMatch = await user.comparePassword(oldPassword)

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "password is incorrect"
            })
        }

        user.password = newPassword
        await user.save()

        return res.status(200).json({
            message: "Password changed successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const uploadProfilePicController = async (req, res) => {
    try {
        const pic = req.file;

        if (!pic) {
            return res.status(400).json({
                message: "Profile pic is required",
            });
        }

        const user = await UserModel.findById(req.user.id);

        const response = await sendToIk(pic.buffer, Date.now() + pic.originalname);

        user.profilePic = response.url;
        await user.save();

        return res.status(200).json({
            message: "Profile uploaded successfully",
            profilePic: response.url,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

module.exports = { getProfileController, updateProfileController, changePasswordController, uploadProfilePicController }