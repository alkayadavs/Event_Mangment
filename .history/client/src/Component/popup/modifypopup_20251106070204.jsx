import { useState, useEffect  } from "react";
import React from 'react'

export default function modifypopup() {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");

      // Load the event data into inputs when popup opens
       useEffect(() => {
        if(eventData){
            setTitle(eventData.title);
            setDate(eventData.date);
            setLocation(eventData.location);    
        }
    }, [eventData]);

    const updateEvent = {
        ...eventData,
        title,
        date,
        location    
    }

     const handleUpdate = () => {
    if (!title || !date || !location) {
      alert("Please fill all fields before updating!");
      return;
    }

     onUpdateEvent(updatedEvent);
    onClose(); 
  };

  if (!eventData) return null; // Don't render if no event is selected

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-xl mb-4">Edit Event</h2>

        <input
          type="text"
          placeholder="Event Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 mb-2 w-full"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 mb-2 w-full"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 mb-4 w-full"
        />

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );

}
