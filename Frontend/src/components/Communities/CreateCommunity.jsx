import React from "react";

const CreateCommunity = () => {
  return (
    <div className="w-full bg-[#F5F6FF] px-10 py-6 min-h-screen">
      <div className="max-w-2xl">

        {/* SCROLLABLE CARD */}
        <div
          className="bg-[#F0F2FF] border border-[#d6d7db] shadow-md rounded-xl p-8 
          flex flex-col gap-8 
          max-h-[calc(100vh-140px)] overflow-y-auto
          scrollbar-thin scrollbar-track-gray-200 scrollbar-thumb-gray-400"
        >
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">
            Create a Community
          </h1>

          {/* NAME */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Community Name
            </label>
            <input
              type="text"
              placeholder="e.g. developers-hub"
              className="border border-[#D1D3E0] rounded-lg p-3 
              focus:ring-2 focus:ring-indigo-400 outline-none transition"
            />
            <p className="text-xs text-gray-500">
              Unique, short and without spaces.
            </p>
          </div>

          {/* DESCRIPTION */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              placeholder="Describe what this community is about..."
              className="border border-[#D1D3E0] rounded-lg p-3 h-32 
              focus:ring-2 focus:ring-indigo-400 outline-none resize-none transition"
            />
          </div>

          {/* CATEGORY */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <select
              className="border border-[#D1D3E0] rounded-lg p-3 
              focus:ring-2 focus:ring-indigo-400 outline-none transition"
            >
              <option value="">Select category</option>
              <option>Technology</option>
              <option>Productivity</option>
              <option>Business</option>
              <option>Startups</option>
              <option>Design</option>
            </select>
          </div>

          {/* RULES */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Community Rules
            </label>
            <textarea
              placeholder="Add rules members must follow..."
              className="border border-[#D1D3E0] rounded-lg p-3 h-28 
              focus:ring-2 focus:ring-indigo-400 outline-none resize-none transition"
            />
          </div>

          {/* VISIBILITY */}
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-gray-700">Visibility</label>

            <div className="flex flex-col gap-3">

              <label className="flex gap-3 items-start p-4 border border-[#D1D3E0] 
                rounded-lg cursor-pointer hover:border-indigo-400 transition">
                <input type="radio" name="visibility" className="mt-1" />
                <div>
                  <p className="text-sm font-semibold">Public</p>
                  <p className="text-xs text-gray-600">Anyone can find and join.</p>
                </div>
              </label>

              <label className="flex gap-3 items-start p-4 border border-[#D1D3E0] 
                rounded-lg cursor-pointer hover:border-indigo-400 transition">
                <input type="radio" name="visibility" className="mt-1" />
                <div>
                  <p className="text-sm font-semibold">Private</p>
                  <p className="text-xs text-gray-600">
                    Only approved members can access.
                  </p>
                </div>
              </label>

            </div>
          </div>

          {/* COVER IMAGE */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Cover Image
            </label>
            <div className="border border-dashed border-[#D1D3E0] rounded-lg p-8 
            text-center cursor-pointer hover:border-indigo-400 transition">
              <p className="text-sm text-gray-600">Click to upload banner</p>
            </div>
          </div>

          {/* SAVE BTN */}
          <button className="bg-[#5869EE] hover:bg-[#495df1] text-white font-semibold 
          py-3 rounded-lg transition">
            Create Community
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCommunity;
