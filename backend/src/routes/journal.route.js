const express = require('express')
const router = express.Router()
const authMiddleWare = require('../middlewares/authMiddleWare')
const { createJournalController, getSingleJournalController, getAllJournalController, deleteJournalController,updateJournalController } = require('../controllers/journal.controller')


router.post("/create", authMiddleWare, createJournalController)
router.get("/", authMiddleWare, getAllJournalController)
router.get("/:id", authMiddleWare, getSingleJournalController)
router.post("/delete/:journalId", authMiddleWare, deleteJournalController)
router.post("/update/:journalId", authMiddleWare, updateJournalController)



module.exports = router
