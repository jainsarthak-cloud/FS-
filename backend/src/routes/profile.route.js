const express = require('express')
const router = express.Router()
const { getProfileController, updateProfileController, changePasswordController, uploadProfilePicController } = require('../controllers/profile.controller')
const authMiddleWare = require('../middlewares/authMiddleWare')
const upload = require('../config/multer')

router.get('/me', authMiddleWare, getProfileController)
router.post('/update', authMiddleWare, updateProfileController)
router.post('/change-password', authMiddleWare, changePasswordController)
router.post('/upload-photo', authMiddleWare, upload.single("image"), uploadProfilePicController)

module.exports = router