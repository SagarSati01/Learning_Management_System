import express from "express";
import { isAuth, isAdmin } from "../middleware/isAuth.js";
import {
  createAssignment,
  getAssignments,
  getSingleAssignment,
  submitAssignment,
  gradeSubmission,
  getSubmissions
} from "../controllers/assignment.controller.js";

const router = express.Router();

// Instructor creates an assignment for a course
router.post("/course/:courseId", isAuth, createAssignment);

// Get all assignments for a course
router.get("/course/:courseId", isAuth, getAssignments);

// Get single assignment
router.get("/:id", isAuth, getSingleAssignment);

// Student submits assignment
router.post("/:id/submit", isAuth, submitAssignment);

// Instructor views all submissions for assignment
router.get("/:id/submissions", isAuth, getSubmissions);

// Instructor grades submission
router.put("/submission/:id/grade", isAuth, gradeSubmission);

export default router;
