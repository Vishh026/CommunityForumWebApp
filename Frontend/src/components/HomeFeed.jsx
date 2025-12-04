import FeedPost from "../components/Post/FeedPost";
import CreatePostWidget from "./Post/CreatePostWidget";
import PopularCommunities from "./Communities/PopularCommunities";
import PostCard from "./Post/PostCard";

const HomeFeed = () => {
  return (
    <div className="mt-4">
      <div className="flex justify-between gap-4 mx-4">
      <div className="mx-5 flex flex-col gap-4 rounded-xl">

        <h1 className="text-3xl font-semibold mb-6">Home(posts)</h1>
        <FeedPost />
      </div>
      <div className="my-6">
        <CreatePostWidget />
        <PopularCommunities />
      </div>
      </div>
    </div>
  );
}

export default HomeFeed;
