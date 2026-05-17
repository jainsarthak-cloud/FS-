const JournalModel = require("../models/journal.model")

const searchAndFilterController = async (req, res) => {
    try {
        const { topic, difficultyLevel, startDate, endDate } = req.query

        let query = { user: req.user.id }

        if (topic) {
            query.topicName = { $regex: topic, $options: "i" }
        }
        if (difficultyLevel) {
            query.difficultyLevel = difficultyLevel
        }
        if (startDate && endDate) {
            query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) }
        }

        const journals = await JournalModel.find(query)

        if (journals.length === 0) {
            return res.status(404).json({
                message: "No journals found"
            })
        }

        return res.status(200).json({
            message: "Journals fetched successfully",
            journals
        })

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })

    }
}

module.exports = { searchAndFilterController }