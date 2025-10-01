import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const isAuth = async (req, res, next) => {
  try {    
    const token = req.cookies?.token 

    if (!token) {
      return res.status(401).json({ message: "Please login" });
    }

    const decoded = jwt.verify(token, process.env.Jwt_Secret);
    console.log(decoded);
    req.user = await User.findById(decoded._id).select("-password");
    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists" });
    }
    next();
  } catch (err) {
    if(err.name==="TokenExpiredError"){
      return res.status(401).json({message:"Session expired, please login again"})
    }
    console.log("JWT ERROR:", err)
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const isAdmin = (req, res, next) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({
      message: "Access denied: Admins only",
    });
    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
};

export const isInstructor = (req, res, next) => {
  try {

    if (req.user.role !== "instructor" && req.user.role !== "admin")
      return res.status(403).json({ message: "Instructor only access" });

    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// export const isAdmin = (req, res, next) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ message: "Admin only access" });
//   }
//   next();
// };
