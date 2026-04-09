import mongoose from "mongoose";

const problemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"]
    },
    tags: [String],
    examples: [
        {
            input: String,
            output: String,
            explanation: String
        }
    ],
    testCases: [
        {
            input: String,
            output: String
        }
    ],
    constraints: String
}, {timestamps: true})

const problemModel = mongoose.models.Problem || mongoose.model("Problem", problemSchema);

export default problemModel;