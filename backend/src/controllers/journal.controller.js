const JournalModel = require("../models/journal.model")

const createJournalController = async (req, res) => {
    try {
        let { topicName, description, studyDuration, difficultyLevel } = req.body

        const userId = req.user.id

        if (!topicName || !description || !studyDuration || !difficultyLevel) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const newJournal = await JournalModel.create({
            topicName, description, studyDuration, difficultyLevel, user: userId
        })

        return res.status(201).json({
            message: "Journal created successfully",
            newJournal
        })
    } catch (error) {
        console.log(error)
        return res.json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const getAllJournalController = async (req, res) => {
    try {
        const allJournals = await JournalModel.find({ user: req.user.id })

        if (allJournals.length == 0) {
            return res.json({
                message: "You have no journals yet"
            })
        }

        return res.json({
            message: "All Journals fetched successfully",
            YourJournals: allJournals,
        })
    } catch (error) {
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        })
    }

}

const getSingleJournalController = async (req, res) => {
    try {
        const journalId = req.params.id

        const journal = await JournalModel.findOne({ _id: journalId, user: req.user.id })

        if (!journal) {
            return res.status(404).json({
                message: "Journal not found"
            })
        }

        return res.status(200).json({
            message: "Journal fetched successfully",
            journal
        })

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })

    }
}

const deleteJournalController = async (req, res) => {
    try {
        const journalId = req.params.journalId

        if (!journalId) {
            return res.status(400).json({
                message: "Journal Id is needed"
            })
        }

        const journal = await JournalModel.findOne({ _id: journalId, user: req.user.id })

        if (!journal) {
            return res.status(404).json({
                message: "Journal not found or unauthorized"
            })
        }

        await JournalModel.findByIdAndDelete(journalId)

        return res.status(200).json({
            message: "Journal deleted successfully",
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const updateJournalController = async (req, res) => {
    try {
        const journalId = req.params.journalId

        const { topicName, description, studyDuration, difficultyLevel } = req.body

        if (!journalId) {
            return res.status(400).json({
                message: "Journal Id is required"
            })
        }

        const journal = await JournalModel.findOne({
            _id: journalId,
            user: req.user.id
        })

        if (!journal) {
            return res.status(404).json({
                message: "Journal not found or unauthorized"
            })
        }

        if (topicName) {
            journal.topicName = topicName
        }
        if (description) {
            journal.description = description
        }
        if (studyDuration) {
            journal.studyDuration = studyDuration
        }
        if (difficultyLevel) {
            journal.difficultyLevel = difficultyLevel
        }
        await journal.save()

        return res.status(200).json({
            message: "Journal updated successfully",
            updatedJournal: journal
        })

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })

    }
}

module.exports = { createJournalController, getAllJournalController, getSingleJournalController, deleteJournalController,updateJournalController }