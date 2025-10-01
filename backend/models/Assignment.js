import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Courses",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  file: {
    type: String, // PDF or resource file (Cloudinary/S3 URL)
  },
  dueDate: {
    type: Date,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Instructor
    required: true,
  },
}, { timestamps: true });

const Assignment = mongoose.model("Assignment", AssignmentSchema);
export default Assignment;
