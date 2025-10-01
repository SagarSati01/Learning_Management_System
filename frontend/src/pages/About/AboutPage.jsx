import React from "react";

import { User, BookOpen, GraduationCap, ShieldCheck, CreditCard, MessageCircleCode } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const AboutPage = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen w-full px-6 py-16 md:px-16 lg:px-32 bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300`}
    >
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 dark:text-indigo-400 mb-4">
          Welcome to SS LearnX
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
          SS LearnX is a modern Learning Management System with AI chatbot support, role-based access, seamless course management, and payment integration.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <img src="/LMS_graphic.png" alt="LMS Graphic" className="h-48 md:h-60 object-contain" />
          <img src="/graphic_design.jpg" alt="Courses Graphic" className="h-48 md:h-60 object-contain" />
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-indigo-100 dark:border-gray-700 flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <User className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Role-Based Access</h3>
          <p className="text-gray-700 dark:text-gray-300">
            User, Instructor, Admin – each with dedicated permissions to manage courses and content.
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-indigo-100 dark:border-gray-700 flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <BookOpen className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Courses & Learning</h3>
          <p className="text-gray-700 dark:text-gray-300">
            Users can buy courses, complete them, and earn certificates. Instructors can add lectures and manage content.
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-indigo-100 dark:border-gray-700 flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <GraduationCap className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Certificates & Achievements</h3>
          <p className="text-gray-700 dark:text-gray-300">
            Complete courses and get official certificates to showcase your skills and accomplishments.
          </p>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-indigo-50 dark:bg-gray-700 shadow-lg rounded-xl flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <ShieldCheck className="w-12 h-12 text-indigo-700 dark:text-indigo-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Admin Control</h3>
          <p className="text-gray-700 dark:text-gray-200">
            Admins approve courses, manage users, and oversee platform operations seamlessly.
          </p>
        </div>
        <div className="p-6 bg-indigo-50 dark:bg-gray-700 shadow-lg rounded-xl flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <CreditCard className="w-12 h-12 text-indigo-700 dark:text-indigo-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Secure Payments</h3>
          <p className="text-gray-700 dark:text-gray-200">
            Integrated Razorpay for smooth, secure, and fast payment transactions.
          </p>
        </div>
        <div className="p-6 bg-indigo-50 dark:bg-gray-700 shadow-lg rounded-xl flex flex-col items-center text-center transition-transform transform hover:scale-105">
          <MessageCircleCode className="w-12 h-12 text-indigo-700 dark:text-indigo-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Chatbot Support</h3>
          <p className="text-gray-700 dark:text-gray-200">
            AI-powered chatbot helps students and instructors navigate the platform efficiently.
          </p>
        </div>
      </section>

      {/* Closing Section */}
      <section className="text-center mt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 dark:text-indigo-400 mb-4">
          Experience Modern Learning Today
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-8">
          SS LearnX combines technology, interactivity, and usability to create a next-gen learning platform for students, instructors, and admins alike.
        </p>
        <img src="/LMS_feature.jpg" alt="Features Illustration" className="mx-auto h-64 md:h-80 object-contain" />
      </section>
    </div>
  );
};

export default AboutPage;
