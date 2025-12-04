import React, { useState } from "react";
import { Camera, Link2, User, Mail, BookOpen, Globe } from "lucide-react";

const EditProfile = () => {
  const [image, setImage] = useState(null);

  return (
    <div className="w-full bg-[#F5F6FF] min-h-screen px-10 py-8">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <h1 className="text-2xl font-semibold mb-6">Edit Profile</h1>

        {/* CARD */}
        <div className="bg-[#F0F2FF] rounded-xl shadow-lg border-[#bcc2fd] p-6">

          {/* PROFILE IMAGE */}
          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <img
                src={
                  image ||
                  "https://via.placeholder.com/120"
                }
                className="w-28 h-28 rounded-full object-cover border"
                alt="profile"
              />

              {/* Upload Button */}
              <label className="absolute bottom-1 right-1 bg-[#5869EE] text-white p-2 rounded-full cursor-pointer hover:bg-[#4656D8] transition">
                <Camera size={18} />
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) =>
                    setImage(URL.createObjectURL(e.target.files[0]))
                  }
                />
              </label>
            </div>

            <div>
              <h2 className="text-xl font-semibold">Your Name</h2>
              <p className="text-sm text-gray-500">
                Update your personal information
              </p>
            </div>
          </div>

          {/* FORM GRID */}
          <div className="grid grid-cols-2 gap-6">
            
            {/* NAME */}
            <div>
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-1">
                <User size={18} className="text-gray-500" />
                <input
                  type="text"
                  className="w-full outline-none"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-1">
                <Mail size={18} className="text-gray-500" />
                <input
                  type="email"
                  className="w-full outline-none"
                  placeholder="example@gmail.com"
                />
              </div>
            </div>

            {/* HEADLINE */}
            <div>
              <label className="text-sm font-medium text-gray-700">Headline</label>
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-1">
                <BookOpen size={18} className="text-gray-500" />
                <input
                  type="text"
                  className="w-full outline-none"
                  placeholder="e.g. UI/UX Member • CSE Student"
                />
              </div>
            </div>

            {/* WEBSITE */}
            <div>
              <label className="text-sm font-medium text-gray-700">Website</label>
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-1">
                <Globe size={18} className="text-gray-500" />
                <input
                  type="text"
                  className="w-full outline-none"
                  placeholder="https://portfolio.com"
                />
              </div>
            </div>
          </div>

          {/* BIO */}
          <div className="mt-6">
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 mt-1 h-28 outline-[#5869EE] resize-none"
              placeholder="Tell something about yourself…"
            ></textarea>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-6">
            <label className="text-sm font-medium text-gray-700">Social Links</label>

            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-2">
              <Link2 size={18} className="text-gray-500" />
              <input
                type="text"
                className="w-full outline-none"
                placeholder="LinkedIn / GitHub / Instagram"
              />
            </div>
          </div>

          {/* SAVE BUTTON */}
          <button className="mt-8 w-full bg-[#5869EE] text-white py-3 font-medium rounded-lg hover:bg-[#4656D8] transition">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
