import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { addFeedback, getCourseFeedback } from "../controllers/feedback.controller.js";

const router = express.Router();

// Student adds feedback for a course
router.post("/course/:courseId", isAuth, addFeedback);

// Get all feedback for a course
router.get("/course/:courseId", getCourseFeedback);

export default router;
