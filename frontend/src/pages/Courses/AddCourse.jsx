import React, { useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { BookOpen, Clock, Upload, FileText } from "lucide-react";
import { useCourseStore } from "../../store/useCourseStore";

const AddCourse = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    OriginalPrice: "",
    duration: "",
    category: "",
    level: "",
    badge: "",
    image: null,
  });

  const fileInputRef=useRef(null);
  const { createCourse } = useCourseStore();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();

      fd.append("title", formData.title);
      fd.append("description", formData.description);
      fd.append("price", formData.price);
      fd.append("OriginalPrice", formData.OriginalPrice || 0);
      fd.append("duration", formData.duration);
      fd.append("category", formData.category);
      fd.append("level", formData.level || "Beginner");
      fd.append("badge", formData.badge || "");

        fd.append("file", formData.image); // 👈 must match multer .single("file")

    await createCourse(fd); // call store action
    setFormData({
      title: "",
      description: "",
      price: "",
      OriginalPrice: "",
      duration: "",
      category: "",
      level: "",
      badge: "",
      image: null,
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="mt-18 px-4 sm:px-6 lg:px-8">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white mb-8">
        <h2 className="text-3xl font-extrabold flex items-center gap-2">
          <BookOpen className="w-8 h-8" /> Add New Course
        </h2>
        <p className="mt-2 text-sm text-indigo-100">
          Fill in the details to create and publish your course 🚀
        </p>
      </div>

      {/* Form Card */}
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border dark:border-gray-800">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
              Course Title
            </label>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              <input
                type="text"
                name="title"
                placeholder="Enter course title"
                value={formData.title}
                onChange={handleChange}
                className="flex-1 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
              Course Description
            </label>
            <textarea
              name="description"
              placeholder="Write a short description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
              dark:border-gray-700 text-gray-800 dark:text-gray-200 
              placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Price & Original Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                <span className="text-green-500">₹</span> Price
              </label>
              <input
                type="number"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                className="flex-1 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                  dark:border-gray-700 text-gray-800 dark:text-gray-200 
                  placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Original Price
              </label>
              <input
                type="number"
                name="OriginalPrice"
                placeholder="Enter original price"
                value={formData.OriginalPrice}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
              Duration (hours)
            </label>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-500" />
              <input
                type="number"
                name="duration"
                placeholder="Enter course duration"
                value={formData.duration}
                onChange={handleChange}
                className="flex-1 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
              dark:border-gray-700 text-gray-800 dark:text-gray-200 
              focus:ring-2 focus:ring-blue-500 outline-none"
              required
            >
              <option value="">Select Category</option>
              <option value="Programming">Programming</option>
              <option value="Design">Design</option>
              <option value="Math">Math</option>
              <option value="Database">Database</option>
              <option value="Business">Business</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Level & Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Level
              </label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Badge
              </label>
              <select
                name="badge"
                value={formData.badge}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Badge (optional)</option>
                <option value="Best Seller">Best Seller</option>
                <option value="Trending">Trending</option>
                <option value="Discount">Discount</option>
                <option value="New">New</option>
              </select>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
              Upload Image
            </label>
            <div className="flex items-center gap-3">
              <Upload className="w-5 h-5 text-pink-500" />
              <input
                type="file"
                ref={fileInputRef}
                name="image"
                onChange={handleFileChange}
                accept="image/*"
                className="flex-1 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 
                dark:border-gray-700 text-gray-800 dark:text-gray-200 
                file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 
                file:text-sm file:font-semibold file:bg-blue-600 file:text-white 
                hover:file:bg-blue-700 transition"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 
            hover:from-blue-700 hover:via-indigo-600 hover:to-purple-700 
            text-white py-3 rounded-lg font-semibold transition-all shadow-md"
          >
            🚀 Publish Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;
