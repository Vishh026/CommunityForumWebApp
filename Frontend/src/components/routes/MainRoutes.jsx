import { Route, Routes } from "react-router-dom";
import MainContainer from "../layout/MainContainer";
import HomeFeed from "../HomeFeed"
import Communities from "../Communities/Communities"
import CreateCommunity from "../Communities/CreateCommunity";
import Authpage from "../Profile/Authpage";
import Profile from "../Profile/Profile";
import CreatePost from "../Post/CreatePost";
import SinglePost from "../Post/SinglePost";
import CommunityPage from "../Communities/CommunityPage";
import EventsFeed from "../Events/EventFeed";
import EventDetails from "../Events/EventDetails";
import CreateEvent from "../Events/CreateEvent";
import MyEvents from "../Events/MyEvents";
import NotificationsPage from "../Notification/NotificationsPage";
import SearchPage from "../Search/SearchPage";
import EditProfile from "../Profile/EditProfile"

const MainRoutes = () => {
  return (
    <Routes>

      {/* PAGES INSIDE MAIN LAYOUT */}
      <Route path="/" element={<MainContainer />}>
        <Route index element={<HomeFeed />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/create-community" element={<CreateCommunity />} />
        <Route path="/community/:id" element={<CommunityPage />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/post/:id" element={<SinglePost />} />
        <Route path="/events" element={<EventsFeed />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/events/create" element={<CreateEvent />} /> 
        <Route path= "/events/my" element = {<MyEvents />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path= "/search" element= {<SearchPage />} />
        <Route path= "/editProfile" element= {<EditProfile />}/>
      </Route>

      {/* PAGE OUTSIDE LAYOUT */}
      <Route path="/auth" element={<Authpage />} />
      <Route path="/profile" element={<Profile />} />

      {/* 404 */}
      <Route path="*" element={<div className="p-8">404 - Page Not Found</div>} />
    </Routes>
  );
};

export default MainRoutes;
