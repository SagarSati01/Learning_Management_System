import mongoose from "mongoose";

const SubmissionSchema = new mongoose.Schema({
  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment",
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Student
    required: true,
  },
  file: {
    type: String, // submitted solution (Cloudinary/S3 link)
    required: true,
  },
  grade: {
    type: Number, // marks awarded
    default: null,
  },
  feedback: {
    type: String, // optional instructor feedback
  },
}, { timestamps: true });

const Submission = mongoose.model("Submission", SubmissionSchema);
export default Submission;
