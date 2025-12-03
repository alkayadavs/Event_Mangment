import { useState } from "react";
import NavbarH from "./NavbarH";
import Addpopup from "../popup/Addpopup";
import Modifypopup from "../popup/modifypopup";

export default function Event() {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Music Festival",
      date: "2025-12-05",
      location: "New York",
      image: (
        <img
          src="/music.jpg"
          alt="Music Festival"
          className="w-full h-40 object-cover mb-2 rounded"
        />
      ),
    },
    {
      id: 2,
      title: "Tech Conference",
      date: "2025-11-20",
      location: "San Francisco",
      image: (
        <img
          src="/confr.jpg"
          alt="Tech Conference"
          className="w-full h-40 object-cover mb-2 rounded"
        />
      ),
    },
    {
      id: 3,
      title: "Art Exhibition",
      date: "2025-10-30",
      location: "Los Angeles",
      image: (
        <img
          src="/arts.jpg"
          alt="Art Exhibition"
          className="w-full h-40 object-cover mb-2 rounded"
        />
      ),
    },
  ]);

  const [editingEvent, setEditingEvent] = useState(null); // store event being edited

  // Add new event
  const handleAddEvent = (newEvent) => {
    const formattedEvent = {
      ...newEvent,
      image: (
        <img
          src={newEvent.image}
          alt={newEvent.title}
          className="w-full h-40 object-cover mb-2 rounded"
        />
      ),
    };
    setEvents([...events, formattedEvent]);
  };

  // Update existing event
  const handleUpdateEvent = (updatedEvent) => {
    const updatedList = events.map((event) =>
      event.id === updatedEvent.id
        ? {
            ...updatedEvent,
            image: (
              <img
                src={updatedEvent.image}
                alt={updatedEvent.title}
                className="w-full h-40 object-cover mb-2 rounded"
              />
            ),
          }
        : event
    );
    setEvents(updatedList);
    setEditingEvent(null); // close popup
    alert("✅ Event updated successfully!");
  };

  // Open modify popup
  const handleModify = (id) => {
    const eventToEdit = events.find((e) => e.id === id);
    setEditingEvent(eventToEdit);
  };

  // Delete event
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const handleView = (id) => {
    const event = events.find((e) => e.id === id);
    alert(`📅 ${event.title}\nDate: ${event.date}\nLocation: ${event.location}`);
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
      <NavbarH />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl text-white font-bold mb-6 text-center">
          Your Events
        </h1>

        <div className="mb-4 text-center">
          <Addpopup onAddEvent={handleAddEvent} />
        </div>

        {events.length === 0 ? (
          <p className="text-center text-gray-600">No events to display.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map(({ id, title, date, location, image }) => (
              <div
                key={id}
                className="bg-white rounded-lg shadow-lg p-5 flex flex-col justify-between"
              >
                <div>
                  {image}
                  <h3 className="text-2xl font-bold mb-2">{title}</h3>
                  <p className="text-sm text-gray-600">
                    <strong>Date:</strong> {date}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Location:</strong> {location}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => handleModify(id)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md"
                  >
                    Modify
                  </button>
                  <button
                    onClick={() => handleDelete(id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleView(id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Modify Popup */}
      {editingEvent && (
        <Modifypopup
          eventData={editingEvent}
          onUpdateEvent={handleUpdateEvent}
          onClose={() => setEditingEvent(null)}
        />
      )}
    </div>
  );
}
