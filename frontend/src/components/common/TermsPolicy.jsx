import React from "react";
// import { useTheme } from "../../context/ThemeContext";


const TermsPolicy = () => {
  // const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen px-6 py-16 md:px-16 lg:px-32 bg-gray-50 dark:bg-gray-900 transition-colors duration-300`}
    >
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 md:p-12 border border-indigo-100 dark:border-gray-700">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-700 dark:text-white mb-6 text-center">
          Terms of Service & Privacy Policy
        </h1>
        <p className="text-gray-800 dark:text-gray-300 mb-8 text-center">
          Welcome to SS LearnX. Please read these terms carefully before using our
          platform.
        </p>

        {/* Terms Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-white mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            By accessing or using our services, you agree to be bound by these Terms of
            Service and our Privacy Policy. If you do not agree, please do not use our
            platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-white mb-4">
            2. User Responsibilities
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Users are responsible for maintaining the confidentiality of their account
            information, and for all activities under their account. You agree to use
            the platform only for lawful purposes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-white mb-4">
            3. Privacy Policy
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We respect your privacy and handle your data according to our Privacy Policy.
            By using our services, you consent to the collection and use of your
            information as outlined in the policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-white mb-4">
            4. Modifications
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We may update these terms from time to time. Continued use of the platform
            signifies acceptance of the latest terms.
          </p>
        </section>

        <section className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} SS LearnX. All rights reserved.
          </p>
        </section>
      </div>

    </div>
  );
};

export default TermsPolicy;
