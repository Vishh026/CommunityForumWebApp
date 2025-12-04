import React from "react";
import { X } from "lucide-react";

const AttendeesList = ({ attendees, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-[420px] rounded-xl shadow-lg p-6 max-h-[80vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Attendees</h2>
          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* List */}
        <div className="flex flex-col gap-4">
          {attendees.map((user, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 border-b pb-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt="user"
                  className="w-10 h-10 rounded-full border object-cover"
                />

                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.department}</p>
                </div>
              </div>

              <button className="px-3 py-1 border text-sm rounded-md hover:bg-gray-100">
                Follow
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AttendeesList;
