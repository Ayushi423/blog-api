import React, { useState } from "react";
import api from "../api/api";

const EditPostModal = ({ post, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: post.title,
    content: post.content,
    category: post.category,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await api.put(`/posts/${post._id}`, formData);
      onSave(response.data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update post.");
    }
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-[#000]/50 backdrop-blur-sm flex justify-center items-center z-50 p-4 font-lora"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="bg-[#fff0f4] border border-[#f7b7c6] rounded-2xl shadow-xl
                   w-full max-w-lg p-8 transition-all duration-300 transform hover:scale-[1.01]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <h2 className="font-playfair text-3xl text-[#8b1c2e] mb-6 text-center">
          ✎ Edit Your Note
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p className="text-red-600 bg-red-100 border border-red-200 rounded-md px-3 py-2 text-sm mb-4">
              {error}
            </p>
          )}

          {/* Title */}
          <div>
            <label className="block mb-1 font-semibold text-sm text-[#8b1c2e]">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-[#cc7582] focus:border-[#8b1c2e]
                         text-lg py-2 px-1 outline-none transition-all duration-200"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block mb-1 font-semibold text-sm text-[#8b1c2e]">
              Content
            </label>
            <textarea
              name="content"
              rows="5"
              value={formData.content}
              onChange={handleChange}
              className="w-full bg-[#ffe6ec] border border-[#f2a7b8] rounded-md
                         shadow-inner px-3 py-2 focus:ring-1 focus:ring-[#8b1c2e] 
                         focus:border-[#8b1c2e] transition-all duration-200 resize-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-1 font-semibold text-sm text-[#8b1c2e]">
              Category
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-[#cc7582] focus:border-[#8b1c2e]
                         py-2 px-1 outline-none transition-all duration-200"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#ffd9e1] text-[#8b1c2e] px-5 py-2 rounded-md
                         hover:bg-[#fbc3cf] transition-all duration-200 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#8b1c2e] text-white px-5 py-2 rounded-md
                         hover:bg-[#6d1423] transition-all duration-200 font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPostModal;
