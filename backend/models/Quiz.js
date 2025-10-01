import mongoose from "mongoose";

const QuizSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Courses",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  questions: [
    {
      question: { type: String, required: true },
      options: [{ type: String, required: true }], // multiple choices
      correctAnswer: { type: Number, required: true }, // index of correct option
    }
  ],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Instructor
    required: true,
  },
}, { timestamps: true });

const Quiz = mongoose.model("Quiz", QuizSchema);
export default Quiz;
