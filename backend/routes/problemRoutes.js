import express from 'express'
import { createProblem, getProblemById, getProblems } from '../controllers/problemController.js';
import protect from '../middleware/authMiddleware.js'
import admin from '../middleware/adminMiddleware.js'

const router = express.Router();

router.get('/', getProblems)
router.get('/:id', getProblemById)
router.post('/addProblem', createProblem)

export default router;