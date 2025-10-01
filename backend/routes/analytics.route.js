import express from "express";
import { isAuth, isAdmin } from "../middleware/isAuth.js";
import { getPlatformStats } from "../controllers/analytics.controller.js";

const router = express.Router();

// GET -> overall platform stats (users, courses, revenue, etc.)
router.get("/stats", isAuth, isAdmin, getPlatformStats);

export default router;
