import React from "react";
import { CheckCircle } from "lucide-react";

const RegisterSuccessModal = ({ event, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white w-[450px] rounded-xl shadow-lg p-6">
        <div className="flex flex-col items-center">
          <CheckCircle size={60} className="text-green-500 mb-3" />

          <h2 className="text-xl font-semibold text-center">
            You're Registered!
          </h2>
          <p className="text-gray-600 text-center mt-2">
            You have successfully registered for <b>{event.title}</b>.
          </p>

          {/* Event Info */}
          <div className="w-full mt-5 p-4 bg-[#F5F6FF] rounded-lg border">
            <p className="text-sm text-gray-600">
              📅 {event.date} • 🕒 {event.time}
            </p>
            <p className="text-sm text-gray-600">📍 {event.location}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Close
            </button>

            <button
              className="px-5 py-2 bg-[#5869EE] text-white rounded-md hover:bg-[#4554e3]"
            >
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterSuccessModal;
