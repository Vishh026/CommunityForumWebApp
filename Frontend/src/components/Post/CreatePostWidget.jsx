import { useNavigate } from "react-router-dom";

const CreatePostWidget = () => {
  const navigate = useNavigate();
  return (
    <div className="min-w- 3xl p-6 rounded-xl border border-[#c8cadb]">
      <h3 className="text-xl font-semibold mb-2">Welcome to CampusConnect</h3>

      <p className="text-gray-600 mb-4">
        This is your home feed. Check what's happening across all communities or
        create a new post.
      </p>

      <button onClick={()=> navigate('/create-post')} className="bg-[#5869EE] hover:bg-[#4755d5] text-white w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2">
        ➕ Create Post
      </button>
    </div>
  );
}

export default CreatePostWidget;
