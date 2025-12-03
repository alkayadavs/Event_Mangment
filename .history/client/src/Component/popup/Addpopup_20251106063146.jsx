import React, { useState } from "react";

export default function Addpopup({ onAddEvent }) {
  const [showPopup, setShowPopup] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newLocation, setNewLocation] = useState("");

  const addEvent = () => {
    if (newTitle && newDate && newLocation) {
      const newEvent = {
        id: Date.now(),
        title: newTitle,
        date: newDate,
        location: newLocation,
        image: "/default.jpg",
      };

      // Call parent handler if passed
      if (onAddEvent) {
        onAddEvent(newEvent);
      }

      // Reset fields and close popup
      setNewTitle("");
      setNewDate("");
      setNewLocation("");
      setShowPopup(false);
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div>
      {/* Button to open popup */}
      <button
        onClick={() => setShowPopup(true)}
        className="px-4 py-2 bg-green-600 text-white rounded"
      >
        Add Event
      </button>

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-80">
            <input
              type="text"
              placeholder="Event Name"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="border p-2 mb-2 w-full"
            />
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="border p-2 mb-2 w-full"
            />
            <input
              type="text"
              placeholder="Location"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="border p-2 mb-4 w-full"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={addEvent}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
