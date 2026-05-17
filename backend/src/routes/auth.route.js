const express = require('express')
const router = express.Router()
const { getMeController,registerController, loginController, logoutController, verifyEmailController, forgotPasswordController, resetPasswordController, updatePasswordController } = require('../controllers/auth.controller')
const authMiddleWare = require('../middlewares/authMiddleWare')


router.get('/reset-password/:token', resetPasswordController)

router.get("/me", authMiddleWare, getMeController);
router.post('/register', registerController)
router.get('/verify/:token', verifyEmailController)
router.post('/login', loginController)
router.post('/logout', authMiddleWare, logoutController)

router.post('/forgot-password', forgotPasswordController)
router.post('/update-password/:userId', updatePasswordController)


module.exports = router