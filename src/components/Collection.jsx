import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";

const Collection = () => {
  const schedule = [
    {
      day: "Monday",
      type: "General Waste",
      time: "7:00 AM - 9:00 AM",
      color: "bg-gray-600",
    },
    {
      day: "Wednesday",
      type: "Recyclables",
      time: "7:00 AM - 9:00 AM",
      color: "bg-blue-600",
    },
    {
      day: "Friday",
      type: "Organic Waste",
      time: "7:00 AM - 9:00 AM",
      color: "bg-green-600",
    },
    {
      day: "Saturday",
      type: "Bulk Items",
      time: "8:00 AM - 12:00 PM",
      color: "bg-orange-600",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-semibold text-center mb-8 text-green-700">
        🗑 Collection Schedule
      </h2>

      {/* Upcoming Notification Box */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded-lg shadow-sm">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-blue-600 mt-1" />
          <div>
            <p className="text-blue-900">
              Your next collection is <strong>tomorrow</strong> for General Waste
            </p>
            <p className="text-blue-700 text-sm mt-1">
              Please place your bins out by <strong>7:00 AM</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {schedule.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 border-l-4"
            style={{ borderColor: item.color.replace("bg-", "") }}
          >
            <span
              className={`${item.color} text-white px-3 py-1 rounded text-sm`}
            >
              {item.day}
            </span>

            <h3 className="text-xl font-semibold mt-3 text-gray-800">
              {item.type}
            </h3>

            <div className="flex items-center gap-2 text-gray-600 mt-2">
              <Clock className="w-4 h-4" />
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Location / Notes Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-green-600">
          📍 Collection Area Information
        </h3>

        <div className="flex items-start gap-3 mb-4">
          <MapPin className="w-5 h-5 text-gray-600 mt-1" />
          <div>
            <p className="text-gray-900">Zone: Downtown District A</p>
            <p className="text-gray-600 text-sm mt-1">
              Collector: Green Team Services
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Important Reminders</h4>
          <ul className="list-disc ml-5 space-y-2 text-gray-700 text-sm">
            <li>Place bins at the curb by 7:00 AM on collection day</li>
            <li>Ensure lids are closed properly</li>
            <li>Separate waste according to type</li>
            <li>Do not overload bins</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Collection;
