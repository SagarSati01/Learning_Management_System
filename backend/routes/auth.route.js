import express from 'express';
import { 
    register,
    verifyUser,
    loginUser,
    myProfile,
    logoutUser, 
    forgotPassword, 
    resetPassword 
} from '../controllers/auth.controller.js';
import { isAdmin, isAuth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post("/auth/register", register);
router.post("/auth/verify", verifyUser);
router.post("/auth/login", loginUser);
router.post("/auth/logout", logoutUser);
router.post("/auth/forgot", forgotPassword);
router.post("/auth/reset", resetPassword);

router.get("/auth/me", isAuth, myProfile);


// router.post("/auth/progress", isAuth, addProgress);
// router.get("/auth/progress", isAuth, getYourProgress);

export default router;