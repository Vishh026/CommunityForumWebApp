import React, { useState } from "react";
import RegisterSuccessModal from "./RegisterSuccessModal";
import AttendeesList from "./AttendeesList";

const EventRegistrationBox = ({ event }) => {
  const [openSuccess, setOpenSuccess] = useState(false);
  const [showAttendees, setShowAttendees] = useState(false);

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6">
      {/* Event Info */}
      <h2 className="text-2xl font-semibold">{event.title}</h2>
      <p className="text-gray-600 mt-1">{event.club}</p>

      <p className="text-sm text-gray-500 mt-1">
        📅 {event.date} • 🕒 {event.time}
      </p>

      {/* Register Button */}
      <button
        onClick={() => setOpenSuccess(true)}
        className="w-full py-3 bg-[#5869EE] text-white font-medium rounded-lg mt-5 hover:bg-[#4554e3] transition"
      >
        Register for Event
      </button>

      {/* Attendees Preview */}
      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-2">
          {event.attendees.length} people registered
        </p>

        <div className="flex items-center gap-2">
          {event.attendees.slice(0, 5).map((p, idx) => (
            <img
              key={idx}
              src={p.avatar}
              className="w-10 h-10 rounded-full border object-cover"
              alt="attendee"
            />
          ))}

          {event.attendees.length > 5 && (
            <button
              onClick={() => setShowAttendees(true)}
              className="text-xs text-[#5869EE] ml-2 hover:underline"
            >
              View all
            </button>
          )}
        </div>
      </div>

      {/* Modals */}
      {openSuccess && (
        <RegisterSuccessModal
          event={event}
          onClose={() => setOpenSuccess(false)}
        />
      )}

      {showAttendees && (
        <AttendeesList
          attendees={event.attendees}
          onClose={() => setShowAttendees(false)}
        />
      )}
    </div>
  );
};

export default EventRegistrationBox;
