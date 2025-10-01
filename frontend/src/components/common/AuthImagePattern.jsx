const AuthImagePattern = ({ title, subtitle, text, logo }) => {
  return (
    <div
      className="hidden lg:flex items-center justify-center 
      bg-gradient-to-r from-indigo-500 to-blue-600 
      dark:from-indigo-900 dark:to-purple-900
      text-white p-12 rounded-l-2xl transition-colors duration-500"
    >
      <div className="max-w-md text-center">
        {/* Logo */}
        <img
          src={logo}
          alt="Logo"
          className="mx-auto mb-16 w-20 h-20 rounded-xl scale-125 "
        />

        {/* Title + Subtitle with spacing */}
        <h2 className="text-3xl font-bold mb-6  text-yellow-500 dark:text-white">{title}</h2>
        <p className="opacity-80 leading-relaxed mb-8">{subtitle}</p>

        {/* Testimonial */}
        {text && (
          <div className="mt-10 bg-white/10 dark:bg-black/30 p-4 rounded-xl">
            <div className="mt-4 flex items-center justify-center space-x-3">
              <div>
                <p className="font-semibold">{text.name}</p>
                <p className="text-sm opacity-70">{text.role}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthImagePattern;
