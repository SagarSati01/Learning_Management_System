import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";
import { toast } from "react-hot-toast";
import axios from 'axios';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  LogOut,
  Video,
} from "lucide-react";
import CoursesPage from "../Courses/CoursesPage.jsx";
import AdminUsers from "../Admin/AdminUsers.jsx";
import { BASE_URL } from "../../main.jsx";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div
    className={`flex items-center gap-4 bg-white dark:bg-gray-900 shadow rounded-xl p-6 border-l-4 ${color}`}
  >
    <Icon className="w-8 h-8 text-gray-600 dark:text-gray-300" />
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  </div>
);

// Placeholder Components
const DashboardSection = ({ stats }) => (
  <div>
    <h2 className="text-2xl font-bold mb-6">Welcome, Admin 🎉</h2>

    {/* Stat cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        icon={Users}
        label="Total Users"
        value={stats?.totalUsers || 0}
        color="border-indigo-500"
      />
      <StatCard
        icon={BookOpen}
        label="Total Courses"
        value={stats?.totalCourses || 0}
        color="border-green-500"
      />
      <StatCard
        icon={Video}
        label="Total Lectures"
        value={stats?.totalLectures || 0}
        color="border-purple-500"
      />
      <StatCard
        icon={BarChart3}
        label="Revenue"
        value="$0 (Demo)"
        color="border-pink-500"
      />
    </div>
  </div>
);
const CoursesSection = () => (
  <div>
    {/* Header with Add Course Button */}
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold dark:text-white">📚 Manage Courses</h2>
      <Link
        to="/instructor/course/new"
        className="font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-100 transition  bg-gradient-to-r from-indigo-600 to-emerald-500 text-white"
      >
        + Create New Course
      </Link>
    </div>
    <CoursesPage />
  </div>
);

const UsersSection = () => (
  // <div>
  //   <h2 className="text-2xl font-bold mb-4">👥 All Users</h2>
  //   <p className="text-gray-600 dark:text-gray-400">User management panel coming soon…</p>
  // </div>
  <AdminUsers />
);

const AnalyticsSection = () => (
  <div>
    <h2 className="text-2xl font-bold mb-4">📊 Analytics</h2>
    <p className="text-gray-600 dark:text-gray-400">
      Analytics charts and reports will appear here…
    </p>
  </div>
);

const AdminDashboard = () => {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(
    localStorage.getItem("adminTab") || "dashboard"
  );
  const [stats, setStats] = useState(null);

  useEffect(() => {
    localStorage.setItem("adminTab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (!authUser || authUser.role !== "admin") {
      navigate("/"); // redirect if not admin
    }
  }, [authUser, navigate]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/admin/stats`, {
          withCredentials:true,
        });
        setStats(data.stats);
      } catch (error) {
        toast.error("Failed to load stats");
      }
    };
    fetchStats();
  }, []);

  // Section Renderer
  const renderSection = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardSection stats={stats}/>;
      case "courses":
        return <CoursesSection />;
      case "users":
        return <UsersSection />;
      case "analytics":
        return <AnalyticsSection />;
      default:
        return <DashboardSection stats={stats}/>;
    }
  };

  return (
    <div className="mt-16 flex min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            Admin Panel
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage everything ⚡
          </p>
        </div>
        <nav className="px-4 space-y-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-2 w-full px-4 py-2 rounded-lg transition ${
              activeTab === "dashboard"
                ? "bg-purple-600 text-white"
                : "text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </button>

          <button
            onClick={() => setActiveTab("courses")}
            className={`flex items-center gap-2 w-full px-4 py-2 rounded-lg transition ${
              activeTab === "courses"
                ? "bg-purple-600 text-white"
                : "text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800"
            }`}
          >
            <BookOpen className="w-5 h-5" /> Courses
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2 w-full px-4 py-2 rounded-lg transition ${
              activeTab === "users"
                ? "bg-purple-600 text-white"
                : "text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800"
            }`}
          >
            <Users className="w-5 h-5" /> Users
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-2 w-full px-4 py-2 rounded-lg transition ${
              activeTab === "analytics"
                ? "bg-purple-600 text-white"
                : "text-gray-700 dark:text-gray-200 hover:bg-purple-100 dark:hover:bg-gray-800"
            }`}
          >
            <BarChart3 className="w-5 h-5" /> Analytics
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-4 py-2 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-gray-800"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">{renderSection()}</main>
    </div>
  );
};

export default AdminDashboard;
