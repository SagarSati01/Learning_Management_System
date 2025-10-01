// src/store/useAuthStore.js
import { create } from "zustand";
import { axiosInstance } from "../services/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isAuth: false,

  // Loading states
  isRegistering: false,
  isVerifying: false,
  isLoggingIn: false,
  isCheckingAuth: true,
  isUpdatingProfile: false,
  btnLoading: false,

  // 🔹 Register   //actions - function 
  register: async (data) => {
    set({ isRegistering: true, btnLoading: true });
    try {
      const res = await axiosInstance.post(`/auth/register`, data);
      toast.success(res.data.message);
      sessionStorage.setItem("activationToken", res.data.activationToken);
      return { success: true, message: res.data.message };
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      set({ isRegistering: false, btnLoading: false });
    }
  },

  // 🔹 Verify OTP
  verify: async (otp) => {
    set({ isVerifying: true, btnLoading: true });
    try {
      const activationToken = sessionStorage.getItem("activationToken");
      console.log(activationToken);
      const res = await axiosInstance.post(`/auth/verify`, { otp, activationToken });
      toast.success(res.data.message);
      sessionStorage.removeItem("activationToken");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Verification failed");
    } finally {
      set({ isVerifying: false, btnLoading: false });
    }
  },

  // 🔹 Login
  login: async (data) => {
    set({ isLoggingIn: true, btnLoading: true });
    try {
      const res = await axiosInstance.post(`/auth/login`, data, { withCredentials: true });
      toast.success(res.data.message);
      set({ authUser: res.data.user, isAuth: true });
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      
    } finally {
      set({ isLoggingIn: false, btnLoading: false });
    }
  },

  // 🔹 Get 
  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const res = await axiosInstance.get(`/auth/me`, { withCredentials: true });
      set({ authUser: res.data.user, isAuth: true });
    } catch (error) {
      set({ authUser: null, isAuth: false });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  // 🔹 Logout
  logout: async () => {
    try {
      await axiosInstance.post(`/auth/logout`, {}, { withCredentials: true });
      set({ authUser: null, isAuth: false });
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  },

  // 🔹 Forgot Password
  forgotPassword: async (email) => {
    set({ btnLoading: true });
    try {
      const res = await axiosInstance.post(`/auth/forgot`, { email });
      toast.success(res.data.message);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send reset link");
    } finally {
      set({ btnLoading: false });
    }
  },

  // 🔹 Reset Password
  resetPassword: async (token, password) => {
    set({ btnLoading: true });
    try {
      const res = await axiosInstance.post(`/auth/reset?token=${token}`, { password });
      toast.success(res.data.message);
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Password reset failed";
    toast.error(message);
    
    if (message.toLowerCase().includes("expired")) {
      return "expired";
    }
    } finally {
      set({ btnLoading: false });
    }
  },
}));
