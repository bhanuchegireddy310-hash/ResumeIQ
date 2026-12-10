const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            index: true,
        },

        fileName: {
            type: String,
            required: true,
        },

        originalName: {
            type: String,
            required: true,
        },

        mimeType: {
            type: String,
            required: true,
        },

        size: {
            type: String,
            default: "",
        },

        extractedText: {
            type: String,
            default: "",
        },

        targetRole: {
            type: String,
            default: "",
        },

        targetCompany: {
            type: String,
            default: "",
        },

        jobDescription: {
            type: String,
            default: "",
        },

        analysis: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Resume", ResumeSchema);