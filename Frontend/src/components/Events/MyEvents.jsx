import React, { useState } from "react";
import { Plus, Calendar, MapPin, Edit, Trash2 } from "lucide-react";
import EventCard from "./EventCard";
import { useNavigate } from "react-router-dom";
import { myCreatedEvents } from "../../data/dummy";

const MyEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState(myCreatedEvents);

  const handleDelete = (id) => {
    const filtered = events.filter((ev) => ev.id !== id);
    setEvents(filtered);
  };

  return (
    <div className="px-10 py-10 bg-[#F5F6FF] min-h-screen">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Events</h1>

        <button
          onClick={() => navigate("/events/create")}
          className="flex items-center gap-2 bg-[#5869EE] text-white px-4 py-2 rounded-lg hover:bg-[#4454DA]"
        >
          <Plus size={18} />
          Create Event
        </button>
      </div>

      <p className="text-gray-500 mt-1">All events created by you</p>

      {/* LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {events.length > 0 ? (
          events.map((event) => (
            <div key={event.id} className="relative group">
              <EventCard event={event} />

              {/* ACTION BUTTONS */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => navigate(`/events/edit/${event.id}`)}
                  className="p-2 bg-white shadow-sm rounded-md hover:bg-gray-100"
                >
                  <Edit size={16} />
                </button>

                <button
                  onClick={() => handleDelete(event.id)}
                  className="p-2 bg-red-50 text-red-600 shadow-sm rounded-md hover:bg-red-100"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-20">
            No events created yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default MyEvents;
