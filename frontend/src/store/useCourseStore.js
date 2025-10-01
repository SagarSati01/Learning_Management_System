import { create } from "zustand";
import axios from "axios";
import { BASE_URL } from "../main"; // adjust if needed
import toast from "react-hot-toast";

export const useCourseStore = create((set, get) => ({
  courses: [],
  course: null,
  myCourses: [],
  lectures: [],
  lecture: null,
  btnLoading: false,
  isLoading: false,
  instructorCourses: [],

  // 🔹 Fetch all courses (Public)
  fetchCourses: async () => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/courses`);
      set({ courses: data.courses });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch courses");
    } finally {
      set({ isLoading: false });
    }
  },

  // 🔹 Fetch single course (Public)
  fetchCourse: async (id) => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/course/${id}`);
      set({ course: data.course });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch course");
    } finally {
      set({ isLoading: false });
    }
  },

  // 🔹 Fetch logged-in user's courses (Student only)
  fetchMyCourses: async () => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/mycourses`, {
        withCredentials: true,
      });
      set({ myCourses: data.courses });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch my courses");
    } finally {
      set({ isLoading: false });
    }
  },

  // 🔹 Checkout for course (Student only)
  checkoutCourse: async (id) => {
    set({ btnLoading: true });
    try {
      const { data } = await axios.post(`${BASE_URL}/course/${id}/checkout`, {}, {
        withCredentials: true,
      });
      return data; // you’ll handle Razorpay/Stripe client-side
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      throw error;
    } finally {
      set({ btnLoading: false });
    }
  },

  // 🔹 Verify payment (Student only)
  verifyPayment: async (id, paymentData) => {
    try {
      const { data } = await axios.post(`${BASE_URL}/course/${id}/payment/verify`, paymentData, {
        withCredentials: true,
      });
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment verification failed");
    }
  },

  // 🔹 Fetch all lectures in a course (Student only)
  fetchLectures: async (courseId) => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/course/${courseId}/lectures`, {
        withCredentials: true,
      });
      set({ lectures: data.lectures });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch lectures");
    } finally {
      set({ isLoading: false });
    }
  },

  // 🔹 Fetch single lecture (Student only)
  fetchLecture: async (id) => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/lecture/${id}`, {
        withCredentials: true,
      });
      set({ lecture: data.lecture });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch lecture");
    } finally {
      set({ isLoading: false });
    }
  },

  // 🔹 Create course (Instructor only)
  createCourse: async (formData) => {
    set({ btnLoading: true });
    try {
      const { data } = await axios.post(`${BASE_URL}/instructor/course/new`, formData,
        {
          withCredentials: true, // 👈 important for cookies
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(data.message);
      get().fetchCourses(); // refresh course list
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create course");
    } finally {
      set({ btnLoading: false });
    }
  },

  // 🔹 Add lecture (Instructor only)
  addLecture: async (id, formData) => {
    set({ btnLoading: true });
    try {
      const { data } = await axios.post(`${BASE_URL}/instructor/course/${id}/add-lecture`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(data.message);
      get().fetchLectures(id); // refresh lectures
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add lecture");
    } finally {
      set({ btnLoading: false });
    }
  },

  // 🔹 Delete lecture (Instructor only)
  deleteLecture: async (id, courseId) => {
    try {
      const { data } = await axios.delete(`${BASE_URL}/lecture/${id}`, {
        withCredentials: true,
      });
      toast.success(data.message);
      get().fetchLectures(courseId);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete lecture");
    }
  },

  // 🔹 Delete course (Admin only)
  deleteCourse: async (id) => {
    try {
      const { data } = await axios.delete(`${BASE_URL}/course/${id}`, {
        withCredentials: true,
      });
      toast.success(data.message);
      get().fetchCourses();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete course");
    }
  },

  fetchInstructorCourses: async () => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(`${BASE_URL}/course/instructor/my-courses`, {
        withCredentials: true,
      });

      set({ instructorCourses: data.courses, isLoading: false });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      set({ isLoading: false });
    }
  },
}));  