// src/pages/Communities/CommunityPage.jsx

import React from "react";
import { useParams } from "react-router-dom";
import { Users, ShieldCheck, Info } from "lucide-react";
import { dummyCommunityDetails } from "../../data/dummy";

const CommunityPage = () => {
  const { id } = useParams();

  const community = dummyCommunityDetails[id];

  if (!community)
    return <div className="p-10 text-gray-600">Community not found.</div>;

  return (
    <div className="w-full bg-[#F5F6FF] min-h-screen pb-10">
      {/* BANNER */}
      <div className="w-full h-40 bg-[#E7E9FF] border-b border-gray-300" />

      {/* HEADER BOX */}
      <div className="max-w-5xl mx-auto px-6 -mt-12">
        <div className="bg-white shadow-md rounded-xl border p-6 flex gap-4 items-center">
          <img
            src={community.image}
            alt="logo"
            className="w-20 h-20 rounded-xl border object-cover"
          />

          <div className="flex-1">
            <h1 className="text-2xl font-semibold">{community.name}</h1>
            <p className="text-sm text-gray-600 mt-1">{community.desc}</p>

            <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
              <Users size={18} /> {community.members} members
            </div>
          </div>

          <button className="px-5 py-2 rounded-md bg-[#5869EE] text-white text-sm hover:bg-[#4654d2]">
            Join Community
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="max-w-5xl mx-auto px-6 mt-6 flex gap-6">
        {/* LEFT SECTION */}
        <div className="flex-1">
          <div className="flex gap-6 border-b pb-3 text-gray-600">
            <button className="text-[#5869EE] font-medium">Posts</button>
            <button className="hover:text-[#5869EE]">About</button>
            <button className="hover:text-[#5869EE]">Rules</button>
          </div>

          <div className="mt-6 text-gray-500">No posts yet.</div>
        </div>

        {/* SIDEBAR */}
        <div className="w-80 mt-4 space-y-4">
          {/* ABOUT */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Info size={18} /> About Community
            </h3>
            <p className="text-sm text-gray-600">{community.fullDesc}</p>
          </div>

          {/* RULES */}
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <ShieldCheck size={18} /> Rules
            </h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {community.rules.map((rule, idx) => (
                <li key={idx}>• {rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
