import React from "react";
import { Bell, CheckCircle, MessageCircle, Users } from "lucide-react";
import { notifications } from "../../data/dummy";
import { useNavigate } from "react-router-dom";

const NotificationDropdown = () => {
  const navigate = useNavigate();

  const iconType = {
    follow: <Users size={18} strokeWidth={1.8} />,
    comment: <MessageCircle size={18} strokeWidth={1.8} />,
    approval: <CheckCircle size={18} strokeWidth={1.8} />,
    system: <Bell size={18} strokeWidth={1.8} />,
  };

  return (
    <div className="
      absolute top-12 right-0 w-96 bg-white/95 backdrop-blur-xl 
      rounded-xl shadow-xl border border-gray-200 z-50
      animate-fadeIn
    ">
      {/* HEADER */}
      <div className="px-5 py-3 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">Notifications</h2>
      </div>

      {/* LIST */}
      <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 px-2">

        {notifications.map((n) => (
          <div
            key={n.id}
            className={`
              flex items-start gap-4 p-4 rounded-lg cursor-pointer transition-all
              ${n.unread ? "bg-[#F3F4FF]" : "hover:bg-gray-50"}
            `}
          >
            {/* AVATAR */}
            <img
              src={n.avatar}
              className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-sm"
              alt="avatar"
            />

            <div className="flex-1">
              <p className="text-[14px] text-gray-700 leading-snug">
                <span className="font-semibold">{n.user}</span> {n.message}
              </p>
              <p className="text-xs text-gray-400 mt-1">{n.time}</p>
            </div>

            {/* ICON */}
            <div className="text-[#5869EE] mt-1">
              {iconType[n.type]}
            </div>
          </div>
        ))}

      </div>

      {/* FOOTER */}
      <div className="px-5 py-3 border-t border-gray-100">
        <button
          onClick={() => navigate("/notifications")}
          className="text-[#5869EE] text-sm font-medium hover:underline w-full text-left"
        >
          View all notifications →
        </button>
      </div>
    </div>
  );
};

export default NotificationDropdown;
