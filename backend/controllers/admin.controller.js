import TryCatch from "../lib/TryCatch.js";
import Courses from "../models/courses.model.js";
import Lecture from "../models/lecture.model.js";

import User from "../models/user.model.js";

export const getAllStats = TryCatch(async (req, res) => {
  const totalCourses = await Courses.countDocuments();
  const totalLectures = await Lecture.countDocuments();
  const totalUsers = await User.countDocuments();

  res.json({ stats: { totalCourses, totalLectures, totalUsers } });
});

export const getAllUser = TryCatch(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } }).select("-password");
  res.json({ users });
});

export const updateRole = TryCatch(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  // Toggle instructor role
  if (user.role === "user") {
    user.role = "instructor";
  } else if (user.role === "instructor") {
    user.role = "user";
  } else {
    return res.status(400).json({ message: "Cannot change this role" });
  }

  await user.save();
  res.json({ message: `Role updated to ${user.role}`, user });
});


export const approveCourse = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  course.status = "approved";
  await course.save();

  res.json({ message: "Course approved", course });
});
