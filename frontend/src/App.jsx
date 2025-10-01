import React,{useEffect} from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { LoaderCircle } from "lucide-react";

import { useAuthStore } from "./store/useAuthStore";

import Navbar from "./components/common/Navbar";
import SignupPage from "./pages/Auth/SignupPage";
import LoginPage from "./pages/Auth/LoginPage";
import HomePage from "./pages/Home/HomePage";
import AboutPage from "./pages/About/AboutPage";

import TermsPrivacy from "./components/common/TermsPolicy";
import FooterWrapper from "./components/common/FooterWrapper";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";
import CoursesPage from "./pages/Courses/CoursesPage";
import CourseDescription from "./pages/Courses/CourseDescription";
import AddCourse from "./pages/Courses/AddCourse";
import PaymentSuccess from "./pages/Payment/PaymentSuccess";
import Dashboard from "./pages/Dashboard/Dashboard";
import CourseStudy from "./pages/Courses/CourseStudy";
import AddLecture from "./pages/Lecture/addLecture";
import InstructorDashboard from "./pages/Dashboard/InstructorDashboard";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
// import CoursesDemo from "./pages/Courses/CoursesDemo";

const App = () => {
  const { isAuth, authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoaderCircle className="animate-spin size-32 " />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <SignupPage />}
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <LoginPage />}
        /> */}
        
        <Route path="/signup" element={authUser?<Navigate to="/dashboard" rep/>:<SignupPage />} />
        <Route path="/login" element={!authUser?<LoginPage />:<Navigate to="/"/> } />    {/*have to check authUser:<Dashbaord? like that*/}
        <Route path="/terms" element={<TermsPrivacy />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/forgot" element={isAuth?<Navigate to="/"/>:<ForgotPassword/>}/>
        <Route path="/reset-password/:token" element={<ResetPassword/>}/>
        
        <Route path="/courses" element={<CoursesPage/>}/>
        {/* <Route path="/courses" element={<CoursesDemo/>}/> */}

        <Route path="/course/:id" element={<CourseDescription user={authUser}/>}/>
        <Route path="/payment-success-page/:id" element={isAuth && <PaymentSuccess authUser={authUser}/>}/>
        
        <Route path="/dashboard" element={<Dashboard authUser={authUser}/>}/>
        <Route path="/course/study/:id" element={<CourseStudy/>}/>


        <Route path="/instructor-dash" element={<InstructorDashboard/>}/>   
        
        <Route path="/instructor/course/new" element={<AddCourse/>}/>   
        <Route path="/instructor/course/:id/add-lecture" element={<AddLecture/>}/>
        
        <Route path="/admin-dashboard" element={<AdminDashboard/>}/>

      </Routes>
        <FooterWrapper/>
      <Toaster />
    </div>
  );
};

export default App;
