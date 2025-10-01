import express from "express";
import {
  getAllCourses,
  getSingleCourse,
  getMyCourses,
  fetchLectures,
  fetchLecture,
  createCourse,
  addLecture,
  deleteCourse,
  deleteLecture,
  getInstructorCourses,
} from "../controllers/course.controller.js";
import { isAuth, isInstructor, isAdmin } from "../middlewares/auth.middleware.js";

// import {approveCourse} from "../controllers/admin.controller.js";
import { checkout,paymentVerification } from "../controllers/payment.controller.js";
import { uploadFiles } from "../lib/multer.js";

const router = express.Router();

// Public (all users)
router.get("/courses", getAllCourses);
router.get("/course/:id", getSingleCourse);

// Student-only (logged in)
router.get("/course/:id/lectures", isAuth, fetchLectures);
router.get("/lecture/:id", isAuth, fetchLecture);
router.get("/mycourses", isAuth, getMyCourses);
router.post("/course/:id/checkout", isAuth, checkout);
router.post("/course/:id/payment/verify", isAuth, paymentVerification);

// Instructor-only
router.post("/instructor/course/new",isAuth,isInstructor,uploadFiles, createCourse);
// isAuth, isInstructor, 
router.post("/instructor/course/:id/add-lecture", isAuth, isInstructor, uploadFiles, addLecture);

router.get("/course/instructor/my-courses",isAuth,isInstructor,getInstructorCourses);


router.delete("/lecture/:id", isAuth, isInstructor, deleteLecture);
router.delete("/course/:id", isAuth, isInstructor, deleteCourse);

export default router;
