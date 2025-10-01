import express from "express";
import { isAuth, isAdmin } from "../middlewares/auth.middleware.js";
import {
  getAllStats,
  getAllUser,
  updateRole,
  approveCourse
} from "../controllers/admin.controller.js";

const router = express.Router();

// 📊 Analytics
router.get("/admin/stats", isAuth, isAdmin, getAllStats);

// 👥 User management
router.get("/admin/users", isAuth, isAdmin, getAllUser);
router.put("/admin/user/:id", isAuth, isAdmin, updateRole);

export default router;
