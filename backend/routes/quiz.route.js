import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import {
  createQuiz,
  getQuiz,
  submitQuiz,
  getQuizAttempts
} from "../controllers/quiz.controller.js";

const router = express.Router();

// Instructor creates quiz for a course
router.post("/course/:courseId", isAuth, createQuiz);

// Get quiz for a course
router.get("/course/:courseId", isAuth, getQuiz);

// Student submits quiz attempt
router.post("/:id/submit", isAuth, submitQuiz);

// Get quiz attempts for a student
router.get("/:id/attempts", isAuth, getQuizAttempts);

export default router;
