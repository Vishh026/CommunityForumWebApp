import React from "react";
import { CalendarPlus, Search } from "lucide-react";
import EventCard from "../Events/EventCard";
import { dummyEvents } from "../../data/dummy";
import { useNavigate } from "react-router-dom";

const EventFeed = () => {
  const navigate = useNavigate();

  return (
    <div className="px-12 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">Upcoming Events & Workshops</h1>

        <button
          onClick={() => navigate("/events/create")}
          className="flex items-center gap-2 bg-[#5869EE] text-white px-4 py-2 
          rounded-md font-medium hover:bg-[#4756d7]"
        >
          <CalendarPlus size={18} />
          Create Event
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search for events, clubs, or workshops..."
          className="w-full border border-gray-300 rounded-lg py-2 px-10 text-gray-700 outline-[#5869EE]"
        />
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-3 gap-6 mt-10">
        {dummyEvents.map((event) => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>
    </div>
  );
};

export default EventFeed;
