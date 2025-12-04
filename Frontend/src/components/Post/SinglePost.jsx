import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { posts } from "../../data/dummy";
import { nestedComments } from "../../data/dummy";
import CommentThread from "../Comments/CommentThread";

import { MessageCircle, Heart, Bookmark } from "lucide-react";

const SinglePost = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  const [comments, setComments] = useState(nestedComments);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");

  if (!post) return <div className="p-10">Post not found.</div>;

  // Add new comment (top level)
  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const newEntry = {
      id: Date.now(),
      parentId: null,
      author: "You",
      text: newComment.trim(),
    };

    setComments([...comments, newEntry]);
    setNewComment("");
  };

  return (
  <div className="flex justify-center bg-[#F0F2FF] min-h-screen py-8 px-4">
    {/* MAIN CONTENT */}
    <div className="w-full max-w-3xl bg-[#f9fafd] rounded-xl shadow-sm border border-[#e4e5ea] p-6">

      {/* POST HEADER */}
      <div className="flex items-center gap-4 mb-5">
        <img 
          src={post.author.avatar} 
          className="w-12 h-12 rounded-full object-cover border"
        />
        <div>
          <h3 className="font-semibold text-[17px]">{post.author.name}</h3>
          <p className="text-sm text-gray-500">{post.author.headline}</p>
          <p className="text-xs text-gray-400 mt-1">{post.timeAgo}</p>
        </div>
      </div>

      {/* POST TITLE */}
      <h1 className="text-2xl font-bold mb-4 leading-snug text-gray-900">
        {post.caption}
      </h1>

      {/* TAGS */}
      <div className="flex flex-wrap gap-2 mb-5">
        {post.tags.map((t, i) => (
          <span 
            key={i}
            className="text-xs bg-[#F0F2FF] text-[#4b57db] px-3 py-1 rounded-full font-medium"
          >
            #{t}
          </span>
        ))}
      </div>

      {/* IMAGE/VIDEO */}
      {post.mediaUrl && (
        <div className="mb-6">
          <img 
            src={post.mediaUrl}
            className="w-full rounded-xl border border-[#c8cadb] object-cover max-h-[450px]"
          />
        </div>
      )}

      {/* ACTION BAR LIKE YOUTUBE */}
      <div className="flex items-center justify-between mb-5">

        {/* LEFT ACTION GROUP */}
        <div className="flex items-center gap-6 text-gray-700">

          <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-1.5 rounded-lg">
            <Heart size={20} /> <span className="font-medium">{post.likes}</span>
          </button>

          <button 
            className="flex items-center gap-2 hover:bg-gray-100 px-3 py-1.5 rounded-lg"
            onClick={() => setShowComments((prev) => !prev)}
          >
            <MessageCircle size={20} /> 
            <span className="font-medium">{comments.length} Comments</span>
          </button>
        </div>

        {/* SAVE BUTTON */}
        <button className="hover:bg-gray-100 px-3 py-2 rounded-lg">
          <Bookmark size={20} />
        </button>
      </div>

      <hr className="my-4 border-b-[#c8cadb]" />

      {/* ADD COMMENT */}
      <div className="flex items-start gap-3 mb-6">
        <img
          src="https://via.placeholder.com/40"
          className="w-10 h-10 rounded-full"
        />

        <div className="flex-1">
          <input
            type="text"
            placeholder="Add a comment…"
            className="w-full  border border-[#c8cadb] outline-[#5869EE] rounded-lg px-4 py-2 bg-[#F0F2FF]"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />

          <button
            onClick={handleAddComment}
            className="mt-2 text-sm text-white bg-[#5869EE] px-4 py-1.5 rounded-lg"
          >
            Post
          </button>
        </div>
      </div>

      {/* COMMENT THREAD */}
      {showComments && (
        <div className="mt-4">
          <CommentThread comments={comments} />
        </div>
      )}
    </div>

    {/* RIGHT SIDEBAR */}
    <aside className="hidden lg:block w-80 ml-8 bg-white rounded-xl border shadow-sm h-fit p-5">
      <h3 className="font-semibold text-lg mb-4">Community</h3>

      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 bg-[#E8EAF4] rounded-lg"></div>
        <div>
          <p className="font-semibold">c/ComputerScience</p>
          <p className="text-xs text-gray-500">42,100 members</p>
        </div>
      </div>

      <button className="w-full py-2 bg-[#5869EE] text-white rounded-md font-medium mb-6">
        Join Community
      </button>

      <h4 className="font-medium text-sm mb-2">Related Posts</h4>

      <div className="space-y-3 text-[14px]">
        <p className="cursor-pointer text-[#5869EE] hover:underline">• Best laptops for engineering students?</p>
        <p className="cursor-pointer text-[#5869EE] hover:underline">• How to prepare for placements?</p>
        <p className="cursor-pointer text-[#5869EE] hover:underline">• Any good coding clubs in campus?</p>
      </div>
    </aside>
  </div>
);

};

export default SinglePost;
