import React, { useMemo, useState } from "react";
import { Search, Users as UsersIcon, FileText, Home as CommunityIcon } from "lucide-react";
import PostCard from "../Post/PostCard"; // adjust path if needed
import UserCard from "../Profile/UserCard";
import CommunityResult from "../Communities/CommunityResults";
import { dummySearch } from "../../data/dummy";
const tabs = [
  { id: "posts", label: "Posts", icon: <FileText size={16} /> },
  { id: "users", label: "Users", icon: <UsersIcon size={16} /> },
  { id: "communities", label: "Communities", icon: <CommunityIcon size={16} /> },
];

const SearchPage = () => {
  const [q, setQ] = useState("");
  const [activeTab, setActiveTab] = useState("posts");

  // memoized filtered results (UI-only search)
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return dummySearch;

    const posts = dummySearch.posts.filter(
      (p) =>
        p.title?.toLowerCase().includes(query) ||
        p.caption?.toLowerCase().includes(query) ||
        p.tags?.some((t) => t.toLowerCase().includes(query))
    );

    const users = dummySearch.users.filter(
      (u) =>
        u.name?.toLowerCase().includes(query) ||
        u.headline?.toLowerCase().includes(query)
    );

    const communities = dummySearch.communities.filter(
      (c) =>
        c.name?.toLowerCase().includes(query) ||
        c.desc?.toLowerCase().includes(query)
    );

    return { posts, users, communities };
  }, [q]);

  return (
    <div className="min-h-screen bg-[#F7F8FC] px-10 py-8">
      <header>
        <h1 className="text-2xl font-semibold">Search</h1>
        <p className="text-sm text-gray-600 mt-1">Find posts, people and communities across CampusConnect.</p>
      </header>

      {/* Search bar */}
      <div className="mt-6 max-w-3xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts, users, communities..."
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-300 focus:border-[#5869EE] outline-none shadow-sm"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-6 text-gray-600 border-b pb-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 pb-2 font-medium ${
                activeTab === t.id ? "text-[#5869EE] border-b-2 border-[#5869EE]" : "hover:text-[#5869EE]"
              }`}
            >
              {t.icon} <span className="capitalize">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 max-w-5xl">
        {activeTab === "posts" && (
          <div className="space-y-5">
            {(q ? results.posts : dummySearch.posts).length === 0 ? (
              <EmptyState query={q} type="posts" />
            ) : (q ? results.posts : dummySearch.posts).map((p) => (
              // PostCard expects `post` prop
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}

        {activeTab === "users" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(q ? results.users : dummySearch.users).length === 0 ? (
              <EmptyState query={q} type="users" />
            ) : (q ? results.users : dummySearch.users).map((u) => (
              <UserCard key={u.id} user={u} />
            ))}
          </div>
        )}

        {activeTab === "communities" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(q ? results.communities : dummySearch.communities).length === 0 ? (
              <EmptyState query={q} type="communities" />
            ) : (q ? results.communities : dummySearch.communities).map((c) => (
              <CommunityResult key={c.id} community={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

function EmptyState({ query, type }) {
  if (!query) {
    return <div className="text-gray-500 mt-6">No results to show yet. Try a keyword above.</div>;
  }
  return (
    <div className="bg-white p-8 rounded-xl border border-gray-200 text-center text-gray-500">
      No {type} match “{query}”
    </div>
  );
}

export default SearchPage;
