import problemModel from "../models/Problem.js";

// Get All Problems
export const getProblems = async (req, res) => {
    try {
        const problems = await problemModel.find().select("-testCases");
        res.json(problems)
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

// Get a single problem
export const getProblemById = async (req, res) => {
    try {
        const problem = await problemModel.findById(req.params.id);

        if (!problem) {
            return res.status(404).json({
                message: "Problem not Found!"
            })
        };

        res.json(problem)

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
};

// Add problem (Admin only)
export const createProblem = async (req, res) => {
    try {
        const {title, description, difficulty, tags, examples, testCases, constraints} = req.body;

        const problem = new problemModel({
            title, description, difficulty, tags, examples, testCases, constraints
        });

        const createdProblem = await problem.save();
        res.status(201).json(createdProblem);
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}