import { Search, Menu, CircleUserRound, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationDropdown from "../Notification/NotificationDropdown";
import { Bell } from "lucide-react";

const Navbar = ({ toggleSidebar }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  // search page
  const [query, setQuery] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      navigate(`/search?q=${query}`);
    }
  };

  return (
    <div className="h-16 border-b border-[#E1E3EF] bg-[#F0F2FF] flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left: Toggle + Logo */}
      <div className="flex items-center gap-3">
        <Menu
          onClick={toggleSidebar}
          className="cursor-pointer text-gray-700"
          size={24}
        />
        <h1 className="font-semibold text-lg text-gray-800">CampusConnect</h1>
      </div>

      {/* Center: Search Bar */}
      <div className="relative w-full max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          size={18}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search posts, communities, members…"
          className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#5869EE] focus:border-transparent outline-none"
        />
      </div>

      <div className="relative">
        <button onClick={() => setOpen(!open)}>
          <Bell size={22} className="text-gray-700" />
        </button>

        {open && <NotificationDropdown />}
      </div>

      {/* Right: Profile */}
      <div className="relative">
        {/* <CircleUserRound
          size={32}
          className="text-gray-700 cursor-pointer hover:text-[#5869EE] transition"
          onClick={() => setOpenMenu((prev) => !prev)}
        /> */}
        <img
          onClick={() => setOpenMenu((prev) => !prev)}
          className="rounded-full h-10 w-10"
          src="https://img.freepik.com/premium-photo/little-girl-with-autumn-outfit-cartoon-character_16109-3624.jpg"
          alt=""
        />

        {/* Dropdown */}
        {openMenu && (
          <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-md">
            <button
              onClick={() => navigate("/profile")}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Profile
            </button>

            <button
              onClick={() => navigate("/settings")}
              className="w-full flex items-center gap-2 text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              <Settings size={16} /> Settings
            </button>

            <button
              onClick={() => navigate("/logout")}
              className="w-full flex items-center gap-2 text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
