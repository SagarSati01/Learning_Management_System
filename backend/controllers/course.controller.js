import Courses from "../models/courses.model.js";
import Lecture from "../models/lecture.model.js";
import User from "../models/user.model.js";
import TryCatch from "../lib/TryCatch.js";
import {rm} from 'fs';
import {promisify} from 'util';
import fs from 'fs';

const unlinkAsync = promisify(fs.unlink);

export const createCourse=TryCatch(async(req,res)=>{

    const {title,description,price,duration,category}=req.body
    const image=req.file?.path || "uploads/default-course.png";

    if (!title || !description || !duration || !category || !image) 
        return res.status(400).json({ message: "Missing required fields" });
  
    
    const course= await Courses.create({
        title:title.trim(),
        description:description.trim(),
        price,
        duration,
        image,
        category,
        createdBy:req.user._id,
        status:"approved",
        
    })
    res.status(201).json({
        message:"Course Created successfully",
        course,
    })
});

export const addLecture=TryCatch(async(req,res)=>{
    const course=await Courses.findById(req.params.id);
    if(!course) return res.status(404).json({
        message:"Course not found"
    })

    const {title,description}=req.body;
    const file=req.file;

    const lecture=await Lecture.create({
        title,
        description,
        video:file?.path,
        course:course._id,

    })
    course.lectures.push(lecture._id);
    await course.save();

    res.status(201).json({
        success:true,
        message:("Lecture added successfully"),
        lecture,

    })
});

// export const deleteLecture=TryCatch(async(req,res)=>{
//     const lecture=await Lecture.findById(req.params.id);
//     if (!lecture) return res.status(404).json({ message: "Lecture not found" });
    
//     if(lecture.video){
//         try{
//             await unlinkAsync(lecture.video);
//         }catch(error){
//             console.warn("Video file not found ,skipping unlink");
//         }
//     }
    
//     await lecture.deleteOne();
//     res.json({
//         message:"Lecture Deleted successfully"
//     })
// })
export const deleteLecture = TryCatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);
  if (!lecture) return res.status(404).json({ message: "Lecture not found" });

  // role check
  const course = await Courses.findById(lecture.course);
  if (req.user.role === "instructor" && course.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not allowed to delete this lecture" });
  }

  // remove lecture reference from course
  await Courses.updateOne(
    { _id: lecture.course },
    { $pull: { lectures: lecture._id } }
  );

  if (lecture.video) {
    try {
      await unlinkAsync(lecture.video);
    } catch (error) {
      console.warn("Video file not found, skipping unlink");
    }
  }

  await lecture.deleteOne();

  res.json({ success: true, message: "Lecture deleted successfully" });
});
export const deleteCourse = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  // role check
  if (req.user.role === "instructor" && course.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not allowed to delete this course" });
  }

  // delete related docs
  await Lecture.deleteMany({ _id: { $in: course.lectures } });
//   await Assignment.deleteMany({ _id: { $in: course.assignments } });
//   await Quiz.deleteMany({ _id: { $in: course.quizzes } });
//   await Feedback.deleteMany({ _id: { $in: course.reviews } });

  // unlink image
  if (course.image) {
    try {
      await unlinkAsync(course.image);
    } catch (err) {
      console.warn("Course image not found, skipping unlink");
    }
  }

  // remove from user subscriptions
  await User.updateMany(
    { "subscription.course": course._id },
    { $pull: { subscription: { course: course._id } } }
  );

  await course.deleteOne();

  res.json({ success: true, message: "Course deleted successfully" });
});


// export const deleteCourse=TryCatch(async(req,res)=>{
//     const course=await Courses.findById(req.params.id);
//     if (!course) return res.status(404).json({ message: "Course not found" });
//     const lectures=await Lecture.find({course:course._id});

//     await Promise.all(
//         lectures.map(async(lecture)=>{
//             if(lecture.video){
//                 try{
//                     await unlinkAsync(lecture.video);
//                 }catch(error){
//                     console.warn("Video file not found, skipping unlink")
//                 }
//             }
//             await lecture.deleteOne();
//         })
//     );
   
//     if (course.image) {
//         try {
//             await unlinkAsync(course.image);
//         }catch (err) {
//             console.warn("Course image not found, skipping unlink");
//         }
//     }

//     await User.updateMany({},{$pull: { subscription:{course:course._id} }})
//     await course.deleteOne();
//     res.json({
//         message:"Course Deleted",
//     })
// })

export const getAllCourses = TryCatch(async (req, res) => {
  const courses = await Courses.find()
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
  res.json({ courses });
});

export const getSingleCourse = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id)
    .populate("lectures")
    .populate("createdBy", "name email");

  if (!course) return res.status(404).json({ message: "Course not found" });

  res.json({ course });
});

export const getMyCourses = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id).populate(
    "subscription.course",
    "title description image"
  );
  res.json({ courses: user.subscription.map((sub) => sub.course) });
});

// Authenticated: fetch all lectures in a course
export const fetchLectures = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id).populate("lectures");
  if (!course) return res.status(404).json({ message: "Course not found" });

  res.json({ lectures: course.lectures });
});

// Authenticated: fetch single lecture
export const fetchLecture = TryCatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);
  if (!lecture) return res.status(404).json({ message: "Lecture not found" });

  res.json({ lecture });
});

export const getInstructorCourses = TryCatch(async (req, res) => {
  if (req.user.role !== "instructor") {
    return res.status(403).json({ message: "Only instructors can view this" });
  }

  // Filter courses where createdBy equals the logged-in instructor's _id
  const courses = await Courses.find({ createdBy: req.user._id }).sort({ createdAt: -1 });

  res.json({ success: true, courses });
});
