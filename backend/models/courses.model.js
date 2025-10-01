import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim:true,
    unique:true
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    default: 0,   // free by default
  },
  OriginalPrice:{
    type:Number,
  },
  duration: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ["Programming", "Design", "Math","Database","Business", "Other"],
    required: true,
  },
  level: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced",],
    default: "Beginner",
  },
   badge: {
    type: String,
    enum: ["Best Seller", "Trending", "Discount", "New"],
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  rating: { 
    type: Number, 
    default: 0 
  },  
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  reviews: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Feedback" 
  }],
  lectures: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Lecture" 
  }],
  quizzes: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Quiz" 
  }],
  assignments: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Assignment" 
  }],
});

const Courses = mongoose.model("Courses", schema);
export default Courses;
