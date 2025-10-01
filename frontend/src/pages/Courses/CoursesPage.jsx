import React, { useEffect } from "react";
import CourseCard from "../../components/courses/CourseCard";
import { useCourseStore } from "../../store/useCourseStore.js";
import { BookOpen } from "lucide-react"; // icon for empty state
import { useAuthStore } from "../../store/useAuthStore.js";

const CoursesPage = () => {
  const { courses, fetchCourses } = useCourseStore();
  const{authUser}=useAuthStore();

  useEffect(() => {
    fetchCourses(); // fetch from backend on mount
  }, []);

  return (
    
    <div className={`container mx-auto px-4 py-10 min-h-[70vh] ${authUser.role==="admin"?"mt-0":"mt-16"}`}>
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
          Available Courses
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Explore our collection of courses and start learning today.
        </p>
      </div>

      {/* Course Grid */}
      {courses && courses.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
          <BookOpen size={48} className="mb-3 text-green-500" />
          <p className="text-lg font-medium">No courses available yet!</p>
          <p className="text-sm mt-1">Please check back later.</p>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
