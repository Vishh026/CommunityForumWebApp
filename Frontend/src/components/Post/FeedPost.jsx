import { useNavigate } from "react-router-dom";

const FeedPost = () => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/post/p1`)}
      className="flex rounded-xl border border-[#c8cadb]"
    >
      {/* Left side indicator (same as yours) */}
      <div className="bg-[#E8EAF4] w-24"></div>

      {/* Right Content */}
      <div className="px-8 py-4 w-full">
        {/* 🔹 Header: Avatar + Community + User + Time + Follow */}
        <div className="flex items-center justify-between mb-3">
          {/* Left side: avatar + text */}
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/50?img=15"
              className="w-10 h-10 rounded-full object-cover"
              alt="user"
            />

            <div className="text-sm text-gray-600">
              <span className="font-semibold text-black">
                c/ComputerScience
              </span>
              <p className="text-xs text-gray-500">
                Posted by <span className="font-medium">u/student123</span> • 3h
                ago
              </p>
            </div>
          </div>

          {/* Right side: Follow + more menu */}
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 text-xs bg-[#5869EE] text-white rounded-md hover:bg-[#4559ED] transition">
              Follow
            </button>
            <button className="text-xl">⋯</button>
          </div>
        </div>

        {/* 🔹 Title */}
        <h2 className="text-md font-semibold mb-3">
          Best study spots on campus for finals week?
        </h2>

        {/* 🔹 Tags */}
        <div className="flex gap-2 mb-4">
          <span className="text-xs bg-[#e9ebff] text-[#5869EE] px-2 py-1 rounded-md">
            #study
          </span>
          <span className="text-xs bg-[#e9ebff] text-[#5869EE] px-2 py-1 rounded-md">
            #library
          </span>
          <span className="text-xs bg-[#e9ebff] text-[#5869EE] px-2 py-1 rounded-md">
            #finals
          </span>
        </div>

        {/* 🔹 Image */}
        <img
          src="https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg"
          alt="campus"
          className="rounded-xl mb-4 w-[1400px] h-[260px] object-cover"
        />

        {/* 🔹 Action Bar */}
        <div className="flex items-center justify-between text-gray-600 text-sm">
          {/* Left side: like / dislike / comments */}
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-1 hover:text-black">
              👍 <span>34</span>
            </button>

            <button className="flex items-center gap-1 hover:text-black">
              👎
            </button>

            <button className="flex items-center gap-2 hover:text-black">
              💬 <span>Comments</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedPost;
