import React, { useState } from "react";
import { Bell, CheckCircle, MessageCircle, Users } from "lucide-react";
import { notifications } from "../../data/dummy";

const NotificationPage = () => {
  const [filter, setFilter] = useState("all");

  const iconType = {
    follow: <Users size={20} strokeWidth={1.8} />,
    comment: <MessageCircle size={20} strokeWidth={1.8} />,
    approval: <CheckCircle size={20} strokeWidth={1.8} />,
    system: <Bell size={20} strokeWidth={1.8} />,
  };

  const filters = [
    { id: "all", name: "All" },
    { id: "comment", name: "Comments" },
    { id: "follow", name: "Follows" },
    { id: "approval", name: "Approvals" },
    { id: "system", name: "System" },
  ];

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  return (
    <div className="flex gap-8 p-8 bg-[#F5F6FF] min-h-screen">

      {/* LEFT SIDEBAR FILTERS */}
      <aside className="w-64 bg-white rounded-xl border shadow-sm p-5 h-fit">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>

        <div className="flex flex-col gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`text-left px-4 py-2 rounded-md font-medium transition ${
                filter === f.id
                  ? "bg-[#5869EE] text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1">
        <h1 className="text-2xl font-semibold mb-4">Notifications</h1>

        <div className="space-y-4">
          {filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`
                flex items-start gap-4 bg-white border rounded-xl p-5 shadow-sm
                transition-all cursor-pointer
                ${n.unread ? "border-[#5869EE]/50 bg-[#F3F4FF]" : "hover:bg-gray-50"}
              `}
            >
              {/* Avatar */}
              <img
                src={n.avatar}
                alt="avatar"
                className="w-12 h-12 rounded-full object-cover border border-gray-200 shadow-sm"
              />

              {/* Text */}
              <div className="flex-1">
                <p className="text-sm text-gray-800 leading-snug">
                  <span className="font-semibold">{n.user}</span> {n.message}
                </p>
                <p className="text-[12px] text-gray-500 mt-1">{n.time}</p>
              </div>

              {/* Icon */}
              <div className="text-[#5869EE]">{iconType[n.type]}</div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredNotifications.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            No notifications found.
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
