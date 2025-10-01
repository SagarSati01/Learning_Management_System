import React from "react";
import { Link, useParams } from "react-router-dom";

const PaymentSuccess = ({ authUser }) => {
  const params = useParams();

  if (!authUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-800 dark:text-gray-300 text-lg">
          You must be logged in to view this page.
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center mt-16 bg-gray-50 dark:bg-gray-950 px-4">
      <div className=" m-4 bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 max-w-md w-full text-center border border-gray-200 dark:border-gray-700">
        {/* Success Icon */}
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-green-600 dark:text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Message */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          Payment Successful
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-1">
          Your course subscription has been activated.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Reference no: <span className="font-mono">{params.id}</span>
        </p>

        {/* Dashboard Link */}
        <Link
        to="/dashboard"
        //   to={`/${authUser._id}/dashboard`}
          className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transform hover:scale-105 transition duration-300"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
