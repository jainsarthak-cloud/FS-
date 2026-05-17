const express = require("express")
const router = express.Router()
const authMiddleWare = require("../middlewares/authMiddleWare")
const { dashboardController } = require("../controllers/dashboard.controller")
const { searchAndFilterController } = require("../controllers/searchAndFilter.controller")


router.get("/", authMiddleWare, dashboardController)
router.get("/search", authMiddleWare, searchAndFilterController)


module.exports = router