import mongoose from "mongoose";

const AnalyticsSchema = new mongoose.Schema({
  totalUsers: { type: Number, default: 0 },
  totalCourses: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 },
  popularCourses: [{
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Courses" },
    enrollments: Number
  }],
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

const Analytics = mongoose.model("Analytics", AnalyticsSchema);
export default Analytics;
