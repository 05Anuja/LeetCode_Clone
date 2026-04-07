import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    problem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Problem"
    },
    code: {
        type: String,
        required: true
    },
    language: {
        type: String
    },
    status: {
        type: String,
        enum: ["Accepted", "Wrong Answer", "Error"]
    },
    output: {
        type: String
    }
}, {timestamps: true});

const submissionModel = mongoose.models.Submission || mongoose.model("Submission", submissionSchema)

export default submissionModel;