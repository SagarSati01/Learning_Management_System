import mongoose from "mongoose";

const schema=mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    video:{
        type:String,
        required:true,
    },
    resources: [
    {
      type: String, // PDF, slides, extra docs
    }
  ],
  duration: {
    type: Number, // in minutes
    default: 0,
  },
  order: {
    type: Number, // for sequencing lectures
    default: 0,
  },
    course:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Courses",
        required:true,
    },
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // instructor
  },

    createdAt:{
        type:Date,
        default:Date.now,
    },

});

const Lecture=mongoose.model("Lecture",schema);
export default Lecture;