import React, { useState } from "react";

export default function Addpopup({ onAddEvent }) {
  const [showPopup, setShowPopup] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("/default.jpg");

  const openPopup = () => setShowPopup(true);
  const closePopup = () => {
    setShowPopup(false);
    setTitle("");
    setDate("");
    setLocation("");
    setImage("/default.jpg");
  };

  const handleAdd = () => {
    if (!title || !date || !location) {
      alert("Please fill all fields!");
      return;
    }

    const newEvent = {
      id: Date.now(),
      title,
      date,
      location,
      image,
    };

    if (onAddEvent) onAddEvent(newEvent);
    closePopup();
  };

  return (
    <>
      <button
        onClick={openPopup}
        className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-md font-semibold shadow-md"
      >
        Create New Event
      </button>

      {showPopup && (
        // overlay with very high z-index so it sits above cards
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          {/* modal content also high z-index */}
          <div className="relative z-50 bg-white rounded-lg shadow-2xl w-80 p-6">
            <h2 className="text-lg font-semibold mb-3">Add New Event</h2>

            <input
              type="text"
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 mb-2 w-full rounded"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border p-2 mb-2 w-full rounded"
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border p-2 mb-2 w-full rounded"
            />

            <input
              type="text"
              placeholder="Image path (e.g. /music.jpg)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="border p-2 mb-4 w-full rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={closePopup}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
