import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCourseStore } from "../../store/useCourseStore";
import { server } from "../../main";

const Dashboard = ({ authUser }) => {
  const { fetchMyCourses, myCourses, isLoading } = useCourseStore();

  useEffect(() => {
    fetchMyCourses();
  }, [fetchMyCourses]);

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
              Continue your learning journey and track your progress here.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex space-x-4">
            <div className="bg-white/20 backdrop-blur-lg px-6 py-3 rounded-2xl text-center shadow-md">
              <p className="text-2xl font-bold">{myCourses.length}</p>
              <p className="text-sm">Enrolled Courses</p>
            </div>
            <div className="bg-white/20 backdrop-blur-lg px-6 py-3 rounded-2xl text-center shadow-md">
              <p className="text-2xl font-bold">0</p>
              <p className="text-sm">Completed</p>
            </div>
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
            My Courses
          </h2>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
            {isLoading ? (
              <p className="text-gray-600 dark:text-gray-400">Loading courses...</p>
            ) : myCourses.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">
                You haven’t purchased any courses yet.
              </p>
            ) : (
<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {myCourses.map((course) => (
    <div
      key={course._id}
      className="bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform flex flex-col"
    >
      <img
        src={`${server}/${course.image}`}
        alt={course.title}
        className="w-full h-40 object-cover"
      />

      {/* Make this a flex column that stretches */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          {course.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
          {course.description}
        </p>

        <Link
          to={`/course/study/${course._id}`}
          className="block w-full text-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-2 rounded-lg font-medium shadow-md transition duration-200 mt-auto"
        >
          Continue Learning
        </Link>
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

export default Dashboard;
