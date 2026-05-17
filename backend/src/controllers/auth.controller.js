const UserModel = require("../models/user.model");
let jwt = require("jsonwebtoken");
const sendMailTo = require("../services/mail.service");


const registerController = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const isExist = await UserModel.findOne({ email })

        if (isExist)
            return res.status(409).json({
                message: "User already registered with this username",
            });

        const newUser = await UserModel.create({
            name, email, password, isVerified: false
        })

        const emailVerification = jwt.sign(
            { email: newUser.email }
            , process.env.JWT_SECRET_KEY,
            { expiresIn: '1h' }
        )

        const verificationLink = `http://localhost:5173/verify/${emailVerification}`;

        await sendMailTo(
            email,
            "Verify Your Email",
            `Click on this link to verify your email: ${verificationLink}`
        )

        const token = newUser.generateJWT()
        res.cookie("token", token)

        console.log(verificationLink)
        return res.status(201).json({
            message: "User registered successfully, please verify your email.",
            user: newUser,
        });
    }

    catch (error) {
        console.log("error in register api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const verifyEmailController = async (req, res) => {
    try {
        const { token } = req.params;

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const user = await UserModel.findOne({
            email: decoded.email
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.isVerified = true;
        await user.save();

        return res.render("email")

    } catch (error) {
        console.log("error in verify email api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// const loginController = async (req, res) => {
//     try {
//         let { email, password } = req.body

//         if (!email || !password) {
//             return res.status(400).json({
//                 message: "All fields are required",
//             });
//         }

//         const isExist = await UserModel.findOne({ email })

//         if (!isExist) {
//             return res.status(404).json({
//                 message: "user not found",
//             });
//         }

//         if (!isExist.isVerified) {
//             return res.status(401).json({
//                 message: "Please verify your email first",
//             });
//         }

//         let checkPass = await isExist.comparePassword(password)

//         if (!checkPass) {
//             return res.status(401).json({
//                 message: "Invalid credentials",
//             });
//         }

//         const token = isExist.generateJWT()
//         res.cookie("token", token)

//         return res.status(200).json({
//             message: "User loggedIn successfully",
//             user: isExist
//         })
//         console.log(req.body);
//         console.log(user);
//     } catch (error) {
//         console.log("error in login api", error);
//         return res.status(500).json({
//             message: "Internal server error",
//             error: error.message
//         });
//     }
// }

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (!user.isVerified) {
            return res.status(401).json({
                message: "Please verify your email first",
            });
        }

        const checkPass = await user.comparePassword(password);

        if (!checkPass) {
            return res.status(401).json({
                message: "Invalid credentials",
            });
        }

        const token = user.generateJWT();
        res.cookie("token", token);

        return res.status(200).json({
            message: "User loggedIn successfully",
            user,
        });

    } catch (error) {
        console.log("error in login api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const logoutController = async (req, res) => {
    try {
        res.clearCookie("token")

        return res.status(200).json({
            message: "User logged out successfully",
        })
    } catch (error) {
        console.log("error in logout api", error);
        return res.status(500).json({
            message: "Internal server error",

        })
    }
}

const forgotPasswordController = async (req, res) => {
    try {
        const { email } = req.body

        if (!email) {
            return res.staus(404).json({
                message: "Email not found",
            })
        }

        const isExist = await UserModel.findOne({ email })

        if (!isExist) {
            return res.status(404).json({
                message: 'User not found with this email'
            })
        }

        const rawToken = jwt.sign({ id: isExist.id }, process.env.JWT_SECRET_KEY, { expiresIn: '15m' })

        const resetLink = `http://localhost:3000/api/auth/reset-password/${rawToken}`

        await sendMailTo(
            email,
            "reset-password",
            `<a href='${resetLink}'>click here<a/>`
        )

        return res.status(200).json({
            message: "Reset link sent",
        });

    } catch (error) {
        console.log("error in fp api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const resetPasswordController = async (req, res) => {
    try {
        const token = req.params.token

        if (!token) {
            return res.status(400).json({
                message: "Invalid request",
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY)

        if (!decode)
            return res.status(401).json({
                message: "Unauthorized request",
            });

        let user = await UserModel.findById(decode.id)

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized request'
            })
        }

        return res.render("reset.ejs", { id: user.id })
    }
    catch (error) {
        console.log("error in fp api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const updatePasswordController = async (req, res) => {
    try {
        const userId = req.params.userId

        if (!userId)
            return res.status(400).json({
                message: "Invalid request",
            });

        const { password } = req.body

        if (!password) {
            return res.status(400).json({
                message: "Invalid request",
            })
        }

        const user = await UserModel.findById(userId)

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            })
        }

        user.password = password
        await user.save()

        return res.render("passwordChanged")
    } catch (error) {
        console.log("error in UP api", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

const getMeController = async (req, res) => {
    try {
        const user = req.user;

        return res.status(200).json({
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { getMeController,registerController, loginController, logoutController, verifyEmailController, forgotPasswordController, resetPasswordController, updatePasswordController }