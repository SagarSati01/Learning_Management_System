import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { generateCertificate, getMyCertificates } from "../controllers/certificate.controller.js";

const router = express.Router();

// Generate certificate after course completion
router.post("/course/certificate/:courseId", isAuth, generateCertificate);

// Get all certificates for logged-in user
router.get("/my", isAuth, getMyCertificates);

export default router;
