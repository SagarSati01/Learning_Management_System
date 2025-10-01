import { Link } from "react-router-dom";
import {
  BookOpen,
  Home,
  GraduationCap,
  Info,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Heart,
  ArrowUp,
  MessageCircle,
  HelpCircle,
  Award,
  Users,
  CreditCard,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useState, useEffect } from "react";

const Footer = ({ type = "" }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [email, setEmail] = useState("");

  const handleAppDownload = () => {
    setShowAlert(true);

    // Auto-hide after 3 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trimEnd()) {
      alert("Please enter a valid email address");
      return;
    }
    // ✅ Later you can send this email to your backend
    // Example:
    // await fetch("/api/newsletter", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email }),
    // });

    alert(`Subscribed with ${email}`);
    setEmail("");
  };

  const { theme } = useTheme();
  const [showScrollTop, setShowScrollTop] = useState(false);
  console.log();
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300 mt-16 relative">
      {/* Newsletter Section (homepage only) */}
      {type === "extended" && (
        <div className="bg-indigo-600 dark:bg-indigo-800 py-10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <h3 className="text-2xl font-bold text-white">
                  Stay Updated with New Courses
                </h3>
                <p className="text-indigo-100 mt-2">
                  Subscribe to our newsletter for the latest updates
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 rounded-lg focus:outline-none focus:ring-2 
             bg-gray-100 dark:bg-slate-700 dark:text-white 
             focus:ring-indigo-300 w-full"
                />
                {/* <button
                  onClick={handleSubscribe}
                  className="bg-emerald-600 dark:bg-emerald-800  text-white font-semibold px-6 py-3 rounded-lg cursor-pointer transition-colors shadow-md"
                >
                  <CreditCard />
                  Subscribe
                </button> */}
                <div className="flex-1 text-center lg:text-left text-white">
                  <button
                    onClick={handleSubscribe}
                    className="bg-emerald-600 dark:bg-emerald-700 inline-flex items-center gap-2 px-6 py-3 border hover:border-white text-white rounded-lg hover:bg-white/10 transition text-sm font-medium"
                  >
                    <CreditCard size={16} />
                    <span>Subscribe</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 group transition-all"
            >
              <div className="size-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-500 dark:to-indigo-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                SS LearnX
              </h1>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Empowering learners with quality education. Access courses,
              develop skills, and achieve your learning goals with our
              comprehensive LMS platform.
            </p>

            {/* App Download Buttons (homepage only) */}
            {type === "extended" && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-2">
                  Download Our App{" "}
                </h4>
                <div className="flex gap-3">
                  <button
                    onClick={handleAppDownload}
                    className=" flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    <i className="fab fa-apple"></i>
                    <span>App Store</span>
                  </button>
                  <button
                    onClick={handleAppDownload}
                    className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    <i className="fab fa-google-play"></i>
                    <span>Play Store</span>
                  </button>
                </div>
                {/* Inline Alert */}
                {showAlert && (
                  <div className=" mt-3 text-sm px-4 py-2 rounded-lg bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 shadow-md">
                    🚧 App is under development. Stay tuned!
                  </div>
                )}
              </div>
            )}

            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              <a
                href="#"
                className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
{/* Quick Links + Support */}
<div className="col-span-1 md:col-span-2">
  <div className="flex flex-row gap-8">
    {/* Quick Links */}
    <div className="flex-1">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <Home className="w-5 h-5 text-indigo-600" />
        Quick Links
      </h3>
      <ul className="space-y-3">
        <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Home</Link></li>
        <li><Link to="/courses" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Courses</Link></li>
        <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">About Us</Link></li>
        <li><Link to="/instructors" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm flex items-center gap-2"><Users className="w-4 h-4" />Instructors</Link></li>
        <li><Link to="/blog" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Blog</Link></li>
      </ul>
    </div>

    {/* Support */}
    <div className="flex-1">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-indigo-600" />
        Support
      </h3>
      <ul className="space-y-3">
        <li><Link to="/help-center" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm flex items-center gap-2"><MessageCircle className="w-4 h-4" />Help Center</Link></li>
        <li><Link to="/faq" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">FAQ</Link></li>
        <li><Link to="/privacy-policy" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Privacy Policy</Link></li>
        <li><Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Terms of Service</Link></li>
        <li><Link to="/refund-policy" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 text-sm">Refund Policy</Link></li>
      </ul>
    </div>
  </div>
</div>


          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-600" />
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-400 text-sm">
                  support@sslearnx.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-400 text-sm">
                  +91 9837012345
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-400 text-sm">
                  Devpur kuria
                  <br />
                  Lamachaur, Haldwani, Uttarakhand 263139
                </span>
              </li>
              {type === "extended" && (
                <li className="flex items-start gap-3 mt-6">
                  <Award className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">
                    Verified and Trusted
                    <br />
                    Online Learning Platform
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Achievements Section (homepage only) */}
        {type === "extended" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 mt-10 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                5K+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Happy Students
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                10+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Expert Instructors
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                20+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Total Courses
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                98%
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Satisfaction Rate
              </div>
            </div>
          </div>
        )}

        {/* Copyright */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} SS LearnX. Made with{" "}
            <Heart className="w-4 h-4 text-red-500 inline" /> by SS LearnX Team
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              to="/privacy-policy"
              className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 text-sm"
            >
              Terms of Service
            </Link>
            <Link
              to="/sitemap"
              className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 text-sm"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 animate-bounce"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
