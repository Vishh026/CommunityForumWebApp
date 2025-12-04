import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Sidebar from "../layout/Sidebar";
import { Outlet } from "react-router-dom";

const MainContainer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar isSidebarOpen={isOpen} />

      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-0"
        }`}
      >
        <Navbar toggleSidebar={toggleSidebar} />

        <div className="flex-1 overflow-y-auto p-6 bg-[#F5F6FB]">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
