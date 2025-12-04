import React from "react";
import { useParams } from "react-router-dom";
import { dummyEvents, eventsData } from "../../data/dummy";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import EventRegistrationBox from "./EventRestistrationBox";

const EventDetails = () => {
  const { id } = useParams();
  const event = dummyEvents.find((e) => e.id === id);
  const events = eventsData[0]
  if (!event)
    return <div className="p-10 text-gray-600">Event not found.</div>;

  return (
    <div className="min-h-screen bg-[#F5F6FF]">
      {/* BANNER */}
      <div className="relative w-full h-80">
        <img
          src={event.cover}
          className="w-full h-full object-cover"
          alt={event.title}
        />

        {/* OVERLAY GRADIENT */}
        <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/70"></div>

        {/* TITLE ON BANNER */}
        <div className="absolute bottom-8 left-12 text-white">
          <h1 className="text-4xl font-bold drop-shadow-lg mb-2">
            {event.title}
          </h1>
          <p className="text-lg text-gray-200 drop-shadow">
            Hosted by {event.club}
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-5xl mx-auto -mt-12 pb-16 px-5">
        <div
          className="bg-white shadow-lg rounded-2xl p-10 border border-gray-200 
          backdrop-blur-xl"
        >
          {/* TOP GRID */}
          <div className="grid grid-cols-2 gap-8 mb-10">

            <div className="flex items-center gap-3">
              <Calendar size={26} className="text-[#5869EE]" />
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="text-lg font-medium">{event.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock size={26} className="text-[#5869EE]" />
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="text-lg font-medium">{event.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={26} className="text-[#5869EE]" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-lg font-medium">{event.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Users size={26} className="text-[#5869EE]" />
              <div>
                <p className="text-sm text-gray-500">Organized By</p>
                <p className="text-lg font-medium">{event.club}</p>
              </div>
            </div>
          </div>

          {/* DIVIDER */}
          <hr className="border-gray-300 my-8" />

          {/* ABOUT SECTION */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">About the Event</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {event.desc}
            </p>
          </div>

          {/* DIVIDER */}
          <hr className="border-gray-300 my-8" />

          {/* CTA BUTTON */}
          <div className="flex justify-start">
            <button
              className="bg-[#5869EE] text-white px-7 py-3 rounded-lg 
              font-medium text-lg hover:bg-[#4654d2] transition shadow-sm"
            >
              Register for the Event
            </button>
          </div>
        </div>
      </div>
      <EventRegistrationBox event={events} />
    </div>
  );
};

export default EventDetails;
