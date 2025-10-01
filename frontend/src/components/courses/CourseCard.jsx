import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";
import { useCourseStore } from "../../store/useCourseStore.js";
import { server } from "../../main.jsx";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { authUser, isAuth } = useAuthStore();   // ✅ use authUser
  const { deleteCourse } = useCourseStore();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this course?")) {
      await deleteCourse(course._id);
    }
  };

  const handleAction = () => {
    if (!isAuth) return navigate("/login");

    if (
      authUser.role === "admin" ||
      (authUser.subscription && authUser.subscription.includes(course._id))
    ) {
      navigate(`/course/study/${course._id}`);
    } else {
      navigate(`/course/${course._id}`);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-green-200 dark:border-green-700">
      {/* Image */}
      {course.image && (
        <img
          src={`${server}/${course.image}`}
          alt={course.title}
          className="w-full h-40 object-cover rounded-t-lg"
        />
      )}

      <div className="px-4 pt-4">
        {/* Category */}
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {course.category}
        </div>

        {/* Title */}
        <h3 className="mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {course.title}
        </h3>

        {/* Duration */}
        <div className="mt-1 text-gray-600 dark:text-gray-300">
          Duration: {course.duration} weeks
        </div>

        {/* Price */}
        <div className="mt-2 text-green-600 dark:text-green-400 font-bold">
          ₹{course.price}
        </div>
      </div>

      {/* Buttons */}
      <div className="px-4 pb-4 pt-2">
        <button
          onClick={handleAction}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition-colors"
        >
          {!isAuth
            ? "Get Started"
            : authUser.role === "admin" ||
              (authUser.subscription && authUser.subscription.includes(course._id))
            ? "Study"
            : "Get Started"}
        </button>

        {authUser?.role === "admin" && (
          <button
            onClick={handleDelete}
            className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition-colors"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
