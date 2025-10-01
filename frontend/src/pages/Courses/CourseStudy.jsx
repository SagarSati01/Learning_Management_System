import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCourseStore } from "../../store/useCourseStore.js";
import { server } from "../../main";
import { useAuthStore } from "../../store/useAuthStore.js";
import { Trash2 } from "lucide-react"; // import a delete icon

const CourseStudy = () => {
  const { id } = useParams(); // courseId
  const {
    fetchLectures,
    fetchLecture,
    lectures,
    fetchCourse,
    course,
    isLoading,
    deleteLecture
  } = useCourseStore();

  const { authUser } = useAuthStore();

  const [activeLecture, setActiveLecture] = useState(null);

  useEffect(() => {
    const loadCourseData = async () => {
      await fetchCourse(id); // get course details
      await fetchLectures(id); // get lectures
    };
    loadCourseData();
  }, [id, fetchLectures, fetchCourse]);

  useEffect(() => {
    if (lectures.length > 0 && !activeLecture) {
      setActiveLecture(lectures[0]);
    }
  }, [lectures]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-700 dark:text-gray-300">Loading course...</p>
      </div>
    );
  }

  return (
    <div className="mt-16 flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Course Header */}
      {course && (
        <div className="relative bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 text-white py-8 px-6 shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-start">
            {/* Left side: title & description */}
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2 drop-shadow-lg text-yellow-300">
                {course.title}
              </h1>

              <p className="text-base md:text-lg mb-4 text-indigo-100 opacity-90 max-w-3xl">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
                <span className="font-medium text-yellow-300">
                  👨‍🏫 Instructor:{" "}
                  <span className="text-white/90">
                    {course.createdBy?.name || "N/A"}
                  </span>
                </span>
                <span className="text-indigo-200">
                  📚 {lectures.length} Lectures
                </span>
                <span className="text-yellow-300">💰 ₹{course.price}</span>
                <span className="text-indigo-200">{course.duration} hours</span>
                <span className="text-yellow-200">
                  📅 Enrolled at: {course.createdAt.split("T")[0]}
                </span>
              </div>
            </div>

            {/* Right side: Add Lecture button */}



            {(authUser?.role=="admin" || (authUser?.role === "instructor" &&
              course?.createdBy?._id === authUser?._id ))&& (
                <Link
                  to={`/instructor/course/${course._id}/add-lecture`}
                  className="relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-gradient-to-r from-green-500 to-green-700 rounded-lg shadow-lg hover:from-green-600 hover:to-green-800 transform hover:scale-105 transition-all duration-300"
                >
                  <span className="absolute inset-0 rounded-lg opacity-20 blur-md"></span>
                  + Add Lecture
                </Link>
              )}
          </div>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar (Lecture List) */}
        <aside className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
            Lectures
          </h2>

<ul className="space-y-2">
  {lectures.map((lec, index) => (
    <li
      key={lec._id}
      className={`flex justify-between items-center px-3 py-2 rounded-lg text-sm font-medium transition
        ${activeLecture?._id === lec._id
          ? "bg-purple-600 text-white"
          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
        }`}
    >
      {/* Lecture title */}
      <span
        onClick={() => setActiveLecture(lec)}
        className="cursor-pointer flex-1"
      >
        {index + 1}. {lec.title}
      </span>

      {/* Delete icon */}
      {(authUser?.role==="admin" || (authUser?.role === "instructor" && course?.createdBy?._id === authUser._id)) && (
        <button
          onClick={async (e) => {
            e.stopPropagation(); // prevent selecting the lecture
            if (window.confirm("Are you sure you want to delete this lecture?")) {
              await deleteLecture(lec._id, course._id); // store action
              fetchLectures(course._id); // refresh list
              if (activeLecture?._id === lec._id) setActiveLecture(null); // reset active
            }
          }}
          className="ml-2 text-red-600 hover:text-red-800 p-1 rounded-full transition"
          title="Delete Lecture"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </li>
  ))}
</ul>

        </aside>

        {/* Main Content (Video/Details) */}
        <main className="flex-1 p-6">
          {activeLecture ? (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {activeLecture.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {activeLecture.description}
                </p>
              </div>

              <div className="w-full max-w-3xl mx-auto bg-black rounded-xl overflow-hidden shadow-lg mb-6">
                <video
                  src={`${server}/${activeLecture.video}`}
                  controls
                  className="w-full h-72"
                ></video>
              </div>
{ (authUser && authUser.role==="admin")?(
      <div className="flex justify-between">
                <Link
                  to={
                    "/admin-dashboard"
                  }
                  className="bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700"
                >
                  Back to Dashboard
                </Link>
                <button
                  onClick={() => {
                    // TODO: call API to mark lecture as complete
                    console.log("Marking complete:", activeLecture._id);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-md"
                >
                  Mark Complete
                </button>
              </div>
):(<div className="flex justify-between">
                <Link
                  to={
                    authUser.role === "user" ? "/dashboard" : "/instructor-dash"
                  }
                  className="bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700"
                >
                  Back to Dashboard
                </Link>
                <button
                  onClick={() => {
                    // TODO: call API to mark lecture as complete
                    console.log("Marking complete:", activeLecture._id);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-md"
                >
                  Mark Complete
                </button>
              </div>)}

            </>
          ) : (
            <p className="text-gray-700 dark:text-gray-300">
              No lecture selected
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default CourseStudy;
