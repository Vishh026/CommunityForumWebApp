// src/components/Communities/CommunityCart.jsx

import React from "react";
import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CommunityCart = ({ id, image, name, desc, members }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/community/${id}`)}
      className="h-full w-full bg-[#F0F2FF] border border-[#E5E7EB] rounded-lg 
      hover:shadow-md transition-all duration-300 cursor-pointer"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-t-lg"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold">{name}</h2>

        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{desc}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="flex items-center gap-1 text-gray-500 text-sm">
            <Users size={18} />
            {members} members
          </span>

          <button className="px-4 py-2 rounded-md bg-[#5869EE] text-white text-sm hover:bg-[#4454DA]">
            Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityCart;
