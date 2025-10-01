import { useState } from "react";
import AuthImagePattern from "../../components/common/AuthImagePattern";
import { useTheme } from "../../context/ThemeContext";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";
import { Eye, EyeOff, Loader2 } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { login, isLoggingIn } = useAuthStore();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const success= await login(formData); 
    if(success)
      navigate("/"); // Navigate after successful login
  };
// bg-gradient-to-r from-indigo-200 to-indigo-300  dark:from-gray-800 dark:to-gray-900
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-300 to-indigo-200 dark:from-gray-800 dark:to-slate-900 pt-20 px-4 transition-colors duration-300">
      <div className="w-full max-w-5xl bg-white dark:bg-gray-800 shadow-xl rounded-2xl flex overflow-hidden transition-colors duration-300">
        {/* Left Side (hidden on mobile) */}
        <AuthImagePattern
          title="Welcome Back!"
          subtitle="Login to access your courses, track progress, and continue learning."
          text={{
            name: "We are pleased to see you ! Let's continue your learning journey.",
            role: "Involve us and we learn.",
          }}
          logo={theme === "dark" ? "/Logo_dark.png" : "/Logo_light.png"}
        />

        {/* Right Side */}
        <div className="flex-1 p-10 flex items-center justify-center min-h-[calc(100vh-10rem)]">
          <div className="w-full max-w-md">

            {/* Header */}
            <div className="flex items-center justify-between mb-14">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Login to <span className="text-indigo-600">SS LearnX</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                New to platform?{" "}
                <Link
                  to="/signup"
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Sign up here
                </Link>
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                required
              />
              <div className="relative ">
                <input
                  type={showPassword ? "text" : "password"} // toggle type
                  name="password"
                  placeholder="Your Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="mt-5 btn w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>
            
               <p className="text-sm text-gray-600 dark:text-gray-200 mt-6">
                Cannot access you account?{" "}
                <Link
                  to="/forgot"
                  className="text-indigo-600 hover:text-cyan-700 dark:hover:text-amber-200 underline text-[16px]"
                >
                  Forgot Password
                </Link>
              </p>
            
              {/* <p className="mt-6  text-blue-600  dark:text-white hover:font-medium hover:underline">
              <Link to="/forgot">Forgot Password !</Link>
            </p> */}
            
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
