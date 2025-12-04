// src/pages/Communities/Communities.jsx

import React from "react";
import { Users, CirclePlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommunityCart from "./CommunityCart";
import { dummyCommunities } from "../../data/dummy";

const Communities = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-12 my-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">Explore Communities</h1>

        <div
          onClick={() => navigate("/create-community")}
          className="flex gap-2 items-center text-white px-4 py-2 bg-[#5869EE] rounded-md cursor-pointer hover:bg-[#4756d7]"
        >
          <CirclePlus size={18} />
          <div>Create community</div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex items-center gap-2 w-full mt-4 relative">
        <Users
          className="absolute top-1/2 left-3 -translate-y-1/2"
          size={22}
        />
        <input
          className="border border-[#D1D3E0] py-2 w-full text-gray-700
          text-sm rounded-md outline-[#5869EE] px-10"
          type="text"
          placeholder="Search for Communities..."
        />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-3 gap-6 mt-8">
        {dummyCommunities.map((item) => (
          <CommunityCart
            key={item.id}
            id={item.id}
            image={item.image}
            name={item.name}
            desc={item.desc}
            members={item.members}
          />
        ))}
      </div>
    </div>
  );
};

export default Communities;
