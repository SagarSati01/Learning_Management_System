// course.seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Courses from "./models/courses.model.js";

dotenv.config();

const seedCourses = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected for Seeding...");

    // Clear old data (optional, so we don’t get duplicates)
    await Courses.deleteMany();

    // Sample courses
 const courses = [
    {
      title: "JavaScript for Beginners",
      description: "Learn the fundamentals of JavaScript, including variables, functions, and DOM manipulation.",
      image: "https://source.unsplash.com/800x400/?javascript,code",
      price: 0,
      OriginalPrice: 49,
      duration: 20,
      category: "Programming",
      level: "Beginner",
      badge: "Best Seller",
      createdBy: "Admin",
      rating: 4.5,
      status: "approved",
    },
    {
      title: "Mastering React.js",
      description: "A complete React.js course covering hooks, context, and building real-world projects.",
      image: "https://source.unsplash.com/800x400/?react,frontend",
      price: 29,
      OriginalPrice: 99,
      duration: 35,
      category: "Programming",
      level: "Intermediate",
      badge: "Trending",
      createdBy: "Admin",
      rating: 4.7,
      status: "approved",
    },
    {
      title: "UI/UX Design Principles",
      description: "Learn modern design techniques, color theory, and user experience strategies.",
      image: "https://source.unsplash.com/800x400/?design,uiux",
      price: 19,
      OriginalPrice: 79,
      duration: 25,
      category: "Design",
      level: "Beginner",
      badge: "New",
      createdBy: "Admin",
      rating: 4.3,
      status: "approved",
    },
    {
      title: "Data Structures & Algorithms in Java",
      description: "Crack coding interviews with a strong foundation in DSA using Java.",
      image: "https://source.unsplash.com/800x400/?java,algorithms",
      price: 39,
      OriginalPrice: 129,
      duration: 40,
      category: "Programming",
      level: "Advanced",
      badge: "Best Seller",
      createdBy: "Admin",
      rating: 4.8,
      status: "approved",
    },
    {
      title: "Business Analytics with Excel",
      description: "Analyze business data effectively with Excel tools, pivot tables, and dashboards.",
      image: "https://source.unsplash.com/800x400/?business,analytics",
      price: 15,
      OriginalPrice: 59,
      duration: 18,
      category: "Business",
      level: "Intermediate",
      badge: "Discount",
      createdBy: "Admin",
      rating: 4.4,
      status: "approved",
    },
    {
      title: "Introduction to Databases with MySQL",
      description: "Learn SQL queries, database design, and optimization using MySQL.",
      image: "https://source.unsplash.com/800x400/?database,sql",
      price: 25,
      OriginalPrice: 89,
      duration: 22,
      category: "Database",
      level: "Beginner",
      badge: "Trending",
      createdBy: "Admin",
      rating: 4.6,
      status: "approved",
    },
    {
      title: "Advanced Mathematics for Engineers",
      description: "Linear algebra, calculus, and probability concepts tailored for engineering applications.",
      image: "https://source.unsplash.com/800x400/?math,engineering",
      price: 30,
      OriginalPrice: 109,
      duration: 45,
      category: "Math",
      level: "Advanced",
      createdBy: "Admin",
      rating: 4.5,
      status: "approved",
    },
    {
      title: "Machine Learning Fundamentals",
      description: "Understand ML algorithms, supervised & unsupervised learning, and build models in Python.",
      image: "https://source.unsplash.com/800x400/?machinelearning,ai",
      price: 49,
      OriginalPrice: 149,
      duration: 50,
      category: "Programming",
      level: "Intermediate",
      badge: "Best Seller",
      createdBy: "Admin",
      rating: 4.9,
      status: "approved",
    },
  ];

    // Insert into DB
    await Courses.insertMany(courses);

    console.log("🎉 Courses Seeded Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error Seeding Courses:", error);
    process.exit(1);
  }
};

seedCourses();
