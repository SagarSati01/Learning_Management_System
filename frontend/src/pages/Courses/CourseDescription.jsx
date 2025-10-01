import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCourseStore } from "../../store/useCourseStore.js";
import { server } from "../../main";
import toast from "react-hot-toast";
import Loader from "../../components/common/Loader.jsx";

const CourseDescription = ({ user }) => {
  // console.log(user)
  const params = useParams();
  const navigate = useNavigate();
  const {
    fetchCourse,
    course,
    isLoading,
    btnLoading,
    checkoutCourse,
    verifyPayment,
    fetchMyCourses,
    myCourses,
  } = useCourseStore();

  useEffect(() => {
    fetchCourse(params.id);
  }, [params.id, fetchCourse]);

const checkoutHandler = async () => {
  try {
    const { course, order } = await checkoutCourse(params.id);

    const options = {
      key: "rzp_test_8Olld15heoZU4j", // ✅ replace with process.env in production
      amount: order.amount,
      currency: "INR",
      name: "SS LearnX",
      description: `Enroll in ${course.title}`,
      order_id: order.id,
      handler: async function (response) {
        try {
          await verifyPayment(params.id, response);
          await fetchMyCourses();
          toast.success("Payment successful!");
          navigate(`/payment-success-page/${response.razorpay_payment_id}`);
        } catch (err) {
          toast.error("Payment verification failed");
        }
      },
      theme: { color: "#8a4baf" },
    };

    new window.Razorpay(options).open();
  } catch (error) {
    toast.error("Checkout failed");
    console.error("Checkout error:", error);
  }
};

  if (isLoading) return <Loader />;
  if (!course) return <p className="text-center mt-6">Course not found</p>;

const alreadyBought =
  myCourses.some((c) => c._id === course._id) ||
  (user?.subscription || []).some(s => s.course === course._id);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen mt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-800 via-purple-800 to-indigo-900 dark:from-indigo-950 dark:via-purple-950 dark:to-indigo-900 text-white py-16 px-6 md:px-16 shadow-xl">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fadeIn">
            <span className="inline-block bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold mb-4 shadow-md">
              Live Classes
            </span>
            <h1 className="text-5xl font-extrabold mb-6 leading-snug drop-shadow-md">
              {course.title}
            </h1>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              {course.description}
            </p>

            <button
              onClick={
                alreadyBought
                  ? () => navigate(`/course/study/${course._id}`)
                  : checkoutHandler
              }
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300"
              disabled={btnLoading}
            >
              {alreadyBought
                ? "Go to Course"
                : btnLoading
                ? "Processing..."
                : "Get admitted to the batch"}
            </button>

            <div className="flex items-center mt-6 space-x-2 text-lg">
              <span className="text-yellow-400 text-xl">⭐⭐⭐⭐</span>
              <span className="opacity-90">(4.5)</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300">
            <img
              src={`${server}/${course.image}`}
              alt={course.title}
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-16 grid md:grid-cols-3 gap-10">
        {/* Left (Overview & Modules) */}
        <div className="md:col-span-2 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 border-b pb-3 border-gray-200 dark:border-gray-700">
              Course Overview
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {course.description}
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 border-b pb-3 border-gray-200 dark:border-gray-700">
              Course Modules
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300 text-lg">
              <li>📅 Duration: {course.duration || "N/A"}</li>
              <li>💰 Price: ₹{course.price}</li>
              <li>👨‍🏫 Instructor: {course.createdBy?.name || "Unknown"}</li>
              <li>
                🎥 Classes: Weekly 3 (example, update if you store schedule)
              </li>
            </ul>
          </div>
        </div>

        {/* Right (Side Card) */}
        <div className="bg-white/70 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700">
          <img
            src={`${server}/${course.image}`}
            alt={course.title}
            className="rounded-xl mb-5 w-full h-48 object-cover shadow-md"
          />
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            ₹{course.price}
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Discover the course and start learning today with top instructors.
          </p>
          <div className="mt-8">
            <button
              onClick={
                alreadyBought
                  ? () => navigate(`/course/study/${course._id}`)
                  : checkoutHandler
              }
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 rounded-2xl font-semibold shadow-md transform hover:scale-105 transition duration-300"
              disabled={btnLoading}
            >
              {alreadyBought
                ? "Study Now"
                : btnLoading
                ? "Processing..."
                : "Buy Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDescription;
