import { NavLink } from "react-router-dom";
import {
  Home,
  Users,
  Calendar,
  MessageSquare,
  User,
  PlusCircle,
} from "lucide-react";

const Sidebar = ({ isSidebarOpen }) => {
  return (
    <div
      className={`z-40 fixed left-0 top-0 transform transition-transform duration-300
        w-64 h-screen bg-[#5869EE] text-white flex flex-col justify-between
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Top Section */}
      <div className="px-5 py-6">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            className="h-6 w-6"
          >
            <g fill="currentColor">
              <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z"></path>
              <path d="M168 96a40 40 0 0 0-80 0v64a40 40 0 0 0 80 0Zm-16 0a24 24 0 0 1-48 0v-8a24 24 0 0 1 48 0Z"></path>
            </g>
          </svg>
          <h1 className="font-bold text-xl">CampusConnect</h1>
        </div>

        {/* Links */}
        <SidebarItem to="/" icon={<Home size={20} />} label="Home" />
        <SidebarItem
          to="/communities"
          icon={<Users size={20} />}
          label="Communities"
        />
        <SidebarItem
          to="/events"
          icon={<Calendar size={20} />}
          label="Events & Clubs"
        />
        <SidebarItem
          to="/chats"
          icon={<MessageSquare size={20} />}
          label="Chats"
        />
        <SidebarItem to="/profile" icon={<User size={20} />} label="Profile" />
      </div>

      {/* Bottom Section */}
      <div className="px-5 py-6 border-t border-white/20">
        <SidebarItem
          to="/create-community"
          icon={<PlusCircle size={20} />}
          label="Create Community"
        />
      </div>
    </div>
  );
};

const SidebarItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-md cursor-pointer transition-all
      ${isActive ? "bg-white text-[#5869EE]" : "hover:bg-[#4559ED]"}
      `
    }
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </NavLink>
);

export default Sidebar;
