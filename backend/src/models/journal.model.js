const mongoose = require("mongoose")

const journalSchema = new mongoose.Schema({

    topicName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    studyDuration: {
        type: String,
        required: true
    },
    difficultyLevel: {
        type: String,
        required: true,
        enum: ["Easy", "Medium", "Hard"]
    },
    date: {
        type: Date,
        default: Date.now
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
}, {
    timestamps: true
})

const JournalModel = mongoose.model("journal", journalSchema)

module.exports = JournalModel