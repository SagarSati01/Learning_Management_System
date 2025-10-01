import mongoose from "mongoose";

const QuizAttemptSchema = new mongoose.Schema({
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Student
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  answers: [
    {
      questionIndex: Number,
      selectedOption: Number, // index of option chosen by student
    }
  ],
  attemptedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

const QuizAttempt = mongoose.model("QuizAttempt", QuizAttemptSchema);
export default QuizAttempt;
