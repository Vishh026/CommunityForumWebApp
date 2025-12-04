import React from "react";
import { useNavigate } from "react-router-dom";

const UserCard = ({ user }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition cursor-pointer"
         onClick={() => navigate(`/profile/${user.id}`)}>
      <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full object-cover" />
      <div className="flex-1">
        <h3 className="font-medium text-sm">{user.name}</h3>
        <p className="text-xs text-gray-500">{user.headline}</p>
      </div>
      <button className="px-3 py-1.5 bg-[#5869EE] text-white text-xs rounded-md hover:bg-[#4454DA]">Follow</button>
    </div>
  );
};

export default UserCard;
