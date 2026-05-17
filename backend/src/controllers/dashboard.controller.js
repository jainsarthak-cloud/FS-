const JournalModel = require("../models/journal.model")

const dashboardController = async (req, res) => {
    try {
        const userId = req.user.id
        const journals = await JournalModel.find({
            user: userId
        })

        const totalEntries = await JournalModel.countDocuments({
            user: userId
        })





        let totalHours = 0
        journals.forEach((elem) => {
            const hours = parseInt(elem.studyDuration)
            totalHours += hours
        })


        const recentTopics = await JournalModel.find({
            user: userId
        })
            .sort({ createdAt: -1 })
            .limit(5)


        const lastWeek = new Date()
        lastWeek.setDate(lastWeek.getDate() - 7)

        const weeklyEntries = await JournalModel.countDocuments({
            user: userId,
            createdAt: { $gte: lastWeek }
        })


        const easyCount = await JournalModel.countDocuments({
            user: userId,
            difficultyLevel: "Easy"
        })
        const mediumCount = await JournalModel.countDocuments({
            user: userId,  
            difficultyLevel: "Medium"
        })
        const hardCount = await JournalModel.countDocuments({
            user: userId,
            difficultyLevel: "Hard"
        })

        return res.status(200).json({
            message: "Dashboard fetched successfully",

            dashboard: {
                totalEntries,
                totalHours,
                weeklyEntries,

                productivityOverview: {
                    easy: easyCount,
                    medium: mediumCount,
                    hard: hardCount
                },

                recentTopics
            }
        })

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })

    }
}

module.exports = { dashboardController }