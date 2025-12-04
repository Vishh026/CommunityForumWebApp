import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ id, title, cover, date, time, location, club }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/events/${id}`)}
      className="bg-white rounded-xl overflow-hidden border border-gray-200 
      hover:shadow-md transition cursor-pointer"
    >
      <img src={cover} alt={title} className="w-full h-48 object-cover" />

      <div className="p-5">
        <h2 className="text-lg font-semibold mb-2">{title}</h2>

        <p className="text-sm text-gray-500 mb-3">{club}</p>

        <div className="flex flex-col gap-2 text-sm text-gray-600">

          <div className="flex items-center gap-2">
            <Calendar size={18} />
            <span>{date}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock size={18} />
            <span>{time}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>{location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
