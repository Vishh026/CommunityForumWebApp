import React, { useState } from "react";
import { Bookmark, Users, Edit, Mail } from "lucide-react";
import PostCard from "../Post/PostCard"; 
import { posts } from "../../data/dummy";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const navigate = useNavigate()
  // Dummy user data (UI only)
  const user = {
    name: "Vaishnavi Dhavan",
    username: "vaishnavi_d",
    headline: "Frontend Developer | CSE Student",
    bio: "Passionate about React, UI/UX, and building creative products.",
    avatar: "https://i.pravatar.cc/150?img=12",
    cover:
      "https://images.pexels.com/photos/3184450/pexels-photo-3184450.jpeg?auto=compress",
    followers: 1280,
    following: 340,
    posts: 12,
    skills: ["React", "UI/UX", "JavaScript", "Tailwind", "Node.js"],
    communities: [
      "Web Developers India",
      "AI & ML Research Club",
      "Entrepreneurs Hub",
    ],
  };

  return (
    <div className="w-full min-h-screen bg-[#F4F5FA] pb-10">
      {/* COVER BANNER */}
      <div className="w-full h-48 bg-gray-300">
        <img
          src={user.cover}
          className="w-full h-full object-cover"
          alt="cover"
        />
      </div>

      {/* PROFILE HEADER */}
      <div className="max-w-4xl mx-auto px-6 -mt-14">
        <div className="bg-white shadow-sm border rounded-xl p-6">
          <div className="flex justify-between">
            {/* Avatar + Info */}
            <div className="flex gap-5">
              <img
                src={user.avatar}
                alt="avatar"
                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow"
              />

              <div>
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <p className="text-gray-600">@{user.username}</p>
                <p className="text-sm mt-1 text-gray-700">{user.headline}</p>
                <p className="text-sm mt-2 text-gray-600 max-w-lg">{user.bio}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {user.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#e9ebff] text-[#5869EE] text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 h-fit">
              <button onClick={()=> navigate('/editProfile')} className="px-4 py-2 bg-[#5869EE] text-white rounded-lg hover:bg-[#4756d7]">
                <Edit size={18} className="inline mr-2" />
                Edit Profile
              </button>
              <button className="px-4 py-2 bg-white border rounded-lg">
                <Mail size={18} className="inline mr-2" />
                Message
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-6 text-gray-700 text-sm">
            <span>
              <strong className="text-black">{user.posts}</strong> Posts
            </span>
            <span>
              <strong className="text-black">{user.followers}</strong> Followers
            </span>
            <span>
              <strong className="text-black">{user.following}</strong> Following
            </span>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-6 flex gap-6 border-b pb-3 text-gray-600">
          <button
            className={`${
              activeTab === "posts" && "text-[#5869EE] font-semibold"
            }`}
            onClick={() => setActiveTab("posts")}
          >
            Posts
          </button>

          <button
            className={`${
              activeTab === "about" && "text-[#5869EE] font-semibold"
            }`}
            onClick={() => setActiveTab("about")}
          >
            About
          </button>

          <button
            className={`${
              activeTab === "communities" && "text-[#5869EE] font-semibold"
            }`}
            onClick={() => setActiveTab("communities")}
          >
            Communities
          </button>

          <button
            className={`${
              activeTab === "saved" && "text-[#5869EE] font-semibold"
            }`}
            onClick={() => setActiveTab("saved")}
          >
            Saved
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="mt-6">
          {/* POSTS TAB */}
          {activeTab === "posts" && (
            <div className="space-y-6">
              {posts.map((p, idx) => (
                <PostCard key={idx} post={p} />
              ))}
            </div>
          )}

          {/* ABOUT TAB */}
          {activeTab === "about" && (
            <div className="bg-white p-5 rounded-xl border text-sm text-gray-700">
              <h3 className="font-semibold text-lg mb-3">About</h3>
              <p>Branch: CSE</p>
              <p>Year: 4th Year</p>
              <p>Email: vaishnavi@example.com</p>
              <p>College: XYZ Institute of Technology</p>
            </div>
          )}

          {/* COMMUNITIES TAB */}
          {activeTab === "communities" && (
            <div className="bg-white p-5 rounded-xl border">
              <h3 className="font-semibold mb-4">Joined Communities</h3>

              <div className="flex flex-col gap-2">
                {user.communities.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-3 border rounded-lg bg-[#F8F9FF] hover:bg-[#eef0ff] cursor-pointer"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SAVED TAB */}
          {activeTab === "saved" && (
            <div className="bg-white p-5 rounded-xl border">
              <h3 className="font-semibold mb-4">Saved Posts</h3>
              <p className="text-sm text-gray-500">No saved posts yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
