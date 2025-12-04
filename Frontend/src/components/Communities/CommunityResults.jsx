import React from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";

const CommunityResult = ({ community }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer">
      <img src={community.image} alt={community.name} className="w-full h-36 object-cover" />
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-sm">{community.name}</h3>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{community.desc}</p>
          </div>
          <div className="text-gray-400 text-xs flex items-center gap-2">
            <Users size={16} /> <span className="text-gray-600">{community.members}</span>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <button onClick={() => navigate(`/community/${community.id}`)} className="px-3 py-1.5 bg-[#5869EE] text-white text-sm rounded-md hover:bg-[#4454DA]">Open</button>
          <button className="text-sm text-gray-600">Join</button>
        </div>
      </div>
    </div>
  );
};

export default CommunityResult;
