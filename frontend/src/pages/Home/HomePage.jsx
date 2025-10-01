// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import {
  Star,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Users,
  LogIn,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuthStore } from "../../store/useAuthStore";

const HomePage = () => {
  const { authUser } = useAuthStore();
  const { theme } = useTheme();
  return (
    <div className="mt-16 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      {/* 🔥 Hero Section with Gradient */}
      <section className="relative mt-10 pb-10 lg:pt-32 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-800 dark:via-purple-800 dark:to-pink-800 opacity-90"></div>

        <div className="mt-5 relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-10">
          {/* Hero Text */}
          <div className="flex-1 text-center lg:text-left text-white">
            <div className="mb-4">
              <Link
                to={authUser ? "/dashboard" : "/login"}
                className="inline-flex items-center gap-2 px-6 py-2 border bg-emerald-500 border-white text-white rounded-lg hover:bg-white/10 transition text-sm font-medium"
              >
                <LogIn size={18} />
                <span>{authUser ? "Dashboard" : "Login"}</span>
              </Link>
            </div>

            <span className="inline-block bg-yellow-400 text-gray-900 font-semibold px-4 py-1 rounded-full text-sm mb-4">
              🎉 60% OFF — Festival Learning Offer!
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
              Learn. Grow. <span className="text-yellow-300">Achieve.</span>
            </h1>
            <p className="max-w-xl mb-8 text-lg">
              Join thousands of learners on{" "}
              <span className="font-semibold">SS LearnX</span> — access
              world-class courses, interactive assignments, and a vibrant
              student community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to={authUser? "/dashboard":"/signup"}
                className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
              >
                Get Started
              </Link>

              <Link
                to="/courses"
                className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white/10 transition"
              >
                Explore Courses
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 flex justify-center">
            <img
              // src="https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-3746.jpg"
              src={theme == "dark" ? "/graphic_green.png" : "/graphic.png"}
              alt="Learning Illustration"
              className="w-80 md:w-96 lg:w-[28rem] drop-shadow-2xl rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* ⭐ Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: <BookOpen size={32} />,
            title: "Courses",
            desc: "Access hundreds of structured courses.",
          },
          {
            icon: <ClipboardList size={32} />,
            title: "Assignments",
            desc: "Practice with guided assignments.",
          },
          {
            icon: <CalendarDays size={32} />,
            title: "Schedule",
            desc: "Stay organized with timetables.",
          },
          {
            icon: <Users size={32} />,
            title: "Community",
            desc: "Learn together with peers & instructors.",
          },
        ].map((f, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition text-center"
          >
            <div className="mx-auto mb-4 text-indigo-600 dark:text-indigo-400">
              {f.icon}
            </div>
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* 📚 Popular Courses Section */}
      <section className="bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Popular Courses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Law Class",
                img: "https://ialm.academy/admin/public/uploads/main/images/27-04-2025/680def3130525.png",
                tag: "Trending",
                tagColor: "bg-indigo-600 text-white",
              },
              {
                title: "IT Basics",
                img: "https://indiancollegeofcorrespondence.com/wp-content/uploads/2025/05/it-course.jpg",
                tag: "60% OFF",
                tagColor: "bg-yellow-400 text-gray-900",
              },
              {
                title: "English Communication",
                img: "https://c8.alamy.com/comp/FWWPGD/learn-english-online-concept-language-courses-on-internet-FWWPGD.jpg",
                tag: "Bestseller",
                tagColor: "bg-green-500 text-white",
              },
            ].map((course, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow hover:shadow-lg transition"
              >
                <img
                  src={course.img}
                  alt={course.title}
                  className="rounded-lg mb-4"
                />
                <h4 className="font-semibold mb-2">{course.title}</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  Learn from industry experts with hands-on guidance.
                </p>
                <span
                  className={`inline-block px-3 py-1 text-xs rounded-full ${course.tagColor}`}
                >
                  {course.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🆓 Free vs Paid Courses */}
      <section className="mt-16 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Our Courses</h2>

        {/* Free + Paid Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free Courses */}
          <div className="p-6 bg-green-100 dark:bg-green-900 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-300">
              Free Courses 🎓
            </h3>
            <p className="text-gray-700 dark:text-gray-200 mb-4">
              Explore a variety of free courses to start your learning journey
              without any cost.
            </p>
          </div>

          {/* Paid Courses */}
          <div className="p-6 bg-yellow-100 dark:bg-yellow-900 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-yellow-700 dark:text-yellow-300">
              Paid Courses 💎
            </h3>
            <p className="text-gray-700 dark:text-gray-200 mb-4">
              Unlock premium content and certifications with our paid courses at
              discounted prices.
            </p>
          </div>
        </div>

        {/* Common Button */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/courses"
            className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md transition"
          >
            Explore Courses
          </Link>
        </div>
      </section>

      {/* 💬 Testimonials Section */}
      <section className="mt-20 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          What Our Students Say ❤️
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Emma Larson",
              text: "SS LearnX helped me land my first internship! The courses are practical and engaging.",
              rating: 5,
            },
            {
              name: "Rahul Sharma",
              text: "Best LMS platform! I loved the community features and the assignments helped me practice daily.",
              rating: 4,
            },
            {
              name: "Sophia Brown",
              text: "The 60% festival offer was amazing! I enrolled in 3 courses and the quality is top-notch.",
              rating: 5,
            },
          ].map((review, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition text-center"
            >
              <div className="flex justify-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                "{review.text}"
              </p>
              <p className="font-semibold text-indigo-600 dark:text-indigo-400">
                — {review.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 🚀 CTA Section */}
      <section className="text-center py-16 mt-20 bg-indigo-600 dark:bg-indigo-700 text-white rounded-2xl shadow-lg max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to start learning?
        </h2>
        <p className="mb-6">
          Join thousands of learners today and take the first step toward your
          future.
        </p>
        <Link
          to="/signup"
          className="px-8 py-4 rounded-xl bg-white text-indigo-700 hover:bg-gray-200 font-semibold shadow-md transition"
        >
          Join Now
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
