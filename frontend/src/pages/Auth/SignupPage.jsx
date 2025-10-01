import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import AuthImagePattern from "../../components/common/AuthImagePattern";
import { useTheme } from "../../context/ThemeContext";
import { useAuthStore } from "../../store/useAuthStore";

const SignupPage = () => {
  const [showVerificationForm, setShowVerificationForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    code:"",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const { theme } = useTheme();
  const { register, isRegistering, verify,isVerifying } = useAuthStore();
  const navigate=useNavigate();

  const validateForm = () => {
    if (!formData.name.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleChange = async(e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!agreedToTerms) {
      toast.error("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }
  
    const res=await register(formData); // store handles all toast messages and loading
    if(res)
        setShowVerificationForm(true); // only show form after calling register
        
  };


  const handleVerify = async (e) => {
    e.preventDefault();
    const res= await verify(formData.code);
    if(res) 
      navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 to-indigo-300  dark:from-gray-800 dark:to-gray-900 pt-20 px-4 transition-colors duration-300">
      <div className="w-full max-w-5xl bg-white dark:bg-gray-800 shadow-xl rounded-2xl flex overflow-hidden transition-colors duration-300">
        {/* Left Side (hidden on mobile) */}
        <AuthImagePattern
          title="Join Us and Unlock Endless Possibilities"
          subtitle="Welcome to SS LearnX - your personal Learning Management System. Sign up now to access free / paid courses , personalized recommendation and seamless user experience."
          text={{
            name: "Unlock knowledge. Unlock your future.",
            role: "Your classroom, your rules.",
          }}
          logo={theme === "dark" ? "/Logo_dark.png" : "/Logo_light.png"}
        />

        {/* Right Side */}
        <div className="flex-1 p-10 flex items-center justify-center min-h-[calc(100vh-10rem)]">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Sign up to <span className="text-indigo-600">SS LearnX</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already a member?{" "}
                <Link
                  to="/login"
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Login here
                </Link>
              </p>
            </div>

            {/* Form */}
            {!showVerificationForm ? (
              <form onSubmit={handleRegister} className="space-y-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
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

                {/* Terms */}
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  {/* <input type="checkbox" id="terms" className="rounded" /> */}
                  <input
                    type="checkbox"
                    id="terms"
                    className="rounded"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />

                  <label htmlFor="terms">
                    By signing up, you agree to our{" "}
                    <a
                      href="/terms"
                      className="text-indigo-600 hover:underline"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="/terms"
                      className="text-indigo-600 hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isRegistering}
                  className="mt-5 btn w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  {isRegistering ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    "Register"
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify} className="space-y-5">
                <input
                  type="text"
                  name="code"
                  placeholder="Verification Code"
                  value={formData.code}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500"
                />
                
                <button
                  type="submit"
                  disabled={isVerifying}
                  className="mt-5 btn w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
