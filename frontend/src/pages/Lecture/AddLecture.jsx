// src/pages/admin/AddLecturePage.jsx
import React, { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useCourseStore } from "../../store/useCourseStore.js";

const AddLecture = () => {
  const { id } = useParams(); 
  const { addLecture, btnLoading } = useCourseStore();

  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    video: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", formData.title);
    fd.append("description", formData.description);
    if (formData.video) fd.append("file", formData.video); // backend expects `req.file`

    const success=await addLecture(id, fd);
    if(success!==false){
      setFormData({ title: "", description: "", video: null });
      
      if(fileInputRef.current)
        fileInputRef.current.value="";
    }
    };

  return (
    <div className="mt-18 max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Add New Lecture
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 w-full px-3 py-2 border rounded-lg shadow-sm 
              focus:ring-2 focus:ring-purple-500 focus:border-purple-500
              dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            className="mt-1 w-full px-3 py-2 border rounded-lg shadow-sm 
              focus:ring-2 focus:ring-purple-500 focus:border-purple-500
              dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Video Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Upload Video
          </label>
          <input
            type="file"
            ref={fileInputRef}
            name="video"
            accept="video/*"
            onChange={handleChange}
            required
            className="mt-1 w-full text-gray-700 dark:text-gray-300"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={btnLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 
            hover:from-purple-700 hover:to-indigo-700 text-white py-2 px-4 
            rounded-lg font-medium shadow-md transition duration-200
            disabled:opacity-50"
        >
          {btnLoading ? "Adding..." : "Add Lecture"}
        </button>
      </form>
    </div>
  );
};

export default AddLecture;
