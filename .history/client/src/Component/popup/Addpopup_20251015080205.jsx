import React from "react";
import { useState } from "react";
import Button from "../navbar/button/Button";

export default function Addpopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newLocation, setNewLocation] = useState("");

  const addEvent = () => {
    if (newTitle && newDate && newLocation) {
      const newEvent = {
        id: 1, // Replace 'length+1' with a valid id logic if needed
        title: newTitle,
        date: newDate,
        location: newLocation,
        image: "/default.jpg", // You can customize this or allow image upload
      };
      // You may want to handle the newEvent here (e.g., add to a list or send to server)
    }
  };
  return (
    <div>
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-80">
            {/* <h2 className="text-xl mb-4">Add New Event</h2> */}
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