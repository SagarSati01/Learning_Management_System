import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCourseStore } from "../../store/useCourseStore.js";
import { server } from "../../main";
import { useAuthStore } from "../../store/useAuthStore.js";

const InstructorDashboard = () => {
  const { authUser } = useAuthStore();
  const { isLoading, fetchInstructorCourses, instructorCourses, deleteCourse } =
    useCourseStore();

  useEffect(() => {
    fetchInstructorCourses();
  }, [fetchInstructorCourses]);

  if (!authUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-800 dark:text-gray-300 text-lg">
          Please log in to access your dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-18 bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 text-white py-12 px-6 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold drop-shadow-md">
              Welcome back, {authUser.name.split(" ")[0]} 👋
            </h1>
            <p className="text-gray-200 mt-2">
              Manage your courses and track your teaching journey here.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <Link
              to="/instructor/course/new"
              className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-100 transition"
            >
              + Create New Course
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-12 grid md:grid-cols-3 gap-10">
        {/* Profile Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            My Profile
          </h2>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 text-center">
            <img
              src={authUser.avatar || "/default_avatar.png"}
              alt={authUser.name}
              className="w-24 h-24 mx-auto rounded-full border-4 border-purple-500 mb-4 object-cover"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {authUser.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{authUser.email}</p>
            <span className="mt-3 inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1 text-sm rounded-full shadow-md">
              {authUser.role}
            </span>
          </div>
        </div>

        {/* Courses Section */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            My Created Courses
          </h2>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
            {isLoading ? (
              <p className="text-gray-600 dark:text-gray-400">
                Loading courses...
              </p>
            ) : instructorCourses.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">
                You haven’t created any courses yet.
                <Link
                  to="/course/new"
                  className="text-purple-600 underline ml-1"
                >
                  Create one now
                </Link>
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {instructorCourses.map((course) => (
                  <div
                    key={course._id}
                    className="bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform flex flex-col"
                  >
                    <img
                      src={`${server}/${course.image}`}
                      alt={course.title}
                      className="w-full h-40 object-cover"
                    />

                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
                        {course.description}
                      </p>

                      <div className="mt-auto flex gap-2">
                        <Link
                          to={`/course/study/${course._id}`}
                          className="flex-1 text-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 rounded-lg font-medium shadow-md hover:from-purple-700 hover:to-indigo-700 transition duration-200"
                        >
                          Manage
                        </Link>

                        <button onClick={() => {
                            if ( window.confirm("Are you sure you want to delete this course?"))
                              deleteCourse(course._id);
                          }}
                          className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium shadow-md hover:bg-red-600 transition duration-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
