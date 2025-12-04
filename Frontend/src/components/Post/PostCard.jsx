import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

const PostCard = ({post}) => {
  console.log(post);
  
  const [showAll, setShowAll] = useState(false);
  const [isFollowing, setIsFollowing] = useState(post.isFollowing);
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [likes, setLikes] = useState(post.likes);

  const toggleFollow = () => setIsFollowing((p) => !p);

  const toggleLike = () => {
    setIsLiked((p) => !p);
    setLikes((l) => (isLiked ? l - 1 : l + 1));
  };

  const toggleBookmark = () => setIsBookmarked((p) => !p);

  return (
    <article
 className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden mb-6">

      {/* Header */}
      <header className="flex items-start justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover border"
          />
          <div>
            <h3 className="font-semibold text-sm">{post.author.name}</h3>
            <p className="text-xs text-gray-500">{post.author.headline}</p>
            <p className="text-[10px] text-gray-400">{post.timeAgo}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleFollow}
            className={`text-xs font-medium px-3 py-1 rounded-md transition ${
              isFollowing
                ? "bg-white text-[#5869EE] border border-[#5869EE]"
                : "bg-[#5869EE] text-white"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>

          <MoreHorizontal size={20} className="text-gray-700 cursor-pointer" />
        </div>
      </header>

      {/* Caption */}
      <div className="px-4 pb-3">
        <p className="text-sm text-gray-800">
          {post.caption.length > 220 && !showAll
            ? post.caption.slice(0, 220) + "..."
            : post.caption}

          {post.caption.length > 220 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="ml-2 text-xs text-[#5869EE]"
            >
              {showAll ? "Show less" : "Read more"}
            </button>
          )}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="text-xs bg-[#e9ebff] text-[#5869EE] px-2 py-1 rounded-md"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Media */}
      {post.mediaUrl && (
        <img
          src={post.mediaUrl}
          alt="post media"
          className="w-full h-72 object-cover"
        />
      )}

      {/* Actions */}
      <div className="flex justify-between px-4 py-3">
        <div className="flex items-center gap-5">
          <button onClick={toggleLike}>
            <Heart
              size={24}
              className={`cursor-pointer ${
                isLiked ? "text-red-500 fill-red-500" : "text-gray-700"
              }`}
            />
          </button>

          <MessageCircle size={24} className="cursor-pointer" />
          <Send size={24} className="cursor-pointer" />
        </div>

        <button onClick={toggleBookmark}>
          <Bookmark
            size={24}
            className={`cursor-pointer ${
              isBookmarked ? "text-[#5869EE] fill-[#5869EE]" : "text-gray-700"
            }`}
          />
        </button>
      </div>

      {/* Likes */}
      <div className="px-4 text-sm font-medium">{likes} likes</div>

      {/* Comments */}
      <div className="px-4 pb-2 text-sm">
        {post.commentsList.slice(0, 2).map((c, index) => (
          <p key={index}>
            <span className="font-medium">{c.name}</span> {c.text}
          </p>
        ))}

        <p className="text-gray-500 text-sm cursor-pointer">
          View all {post.comments} comments
        </p>
      </div>

      {/* Add comment */}
      <div className="flex items-center gap-3 px-4 pb-4">
        <img
          src="https://via.placeholder.com/32"
          alt="your avatar"
          className="w-8 h-8 rounded-full"
        />
        <input
          type="text"
          placeholder="Add a comment…"
          className="flex-1 text-sm py-2 outline-none border-b border-gray-200"
        />
        <button className="text-[#5869EE] text-sm font-medium">Post</button>
      </div>
    </article>
  );
};

export default PostCard;
