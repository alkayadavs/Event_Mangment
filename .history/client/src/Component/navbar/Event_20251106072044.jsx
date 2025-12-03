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
          className="w-full h-48 object-cover rounded-t-lg"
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
          className="w-full h-48 object-cover rounded-t-lg"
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
          className="w-full h-48 object-cover rounded-t-lg"
        />
      ),
    },
  ]);

  const [editingEvent, setEditingEvent] = useState(null);

  const handleAddEvent = (newEvent) => {
    const formattedEvent = {
      ...newEvent,
      image: (
        <img
          src={newEvent.image}
          alt={newEvent.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      ),
    };
    setEvents([...events, formattedEvent]);
  };

  const handleUpdateEvent = (updatedEvent) => {
    const updatedList = events.map((event) =>
      event.id === updatedEvent.id
        ? {
            ...updatedEvent,
            image: (
              <img
                src={updatedEvent.image}
                alt={updatedEvent.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
            ),
          }
        : event
    );
    setEvents(updatedList);
    setEditingEvent(null);
  };

  const handleModify = (id) => {
    const eventToEdit = events.find((e) => e.id === id);
    setEditingEvent(eventToEdit);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const handleView = (id) => {
    alert(`Show details of event ID: ${id}`);
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 min-h-screen flex flex-col">
      <NavbarH />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-5xl text-white font-extrabold mb-8 text-center drop-shadow-lg">
          Your Events
        </h1>

        <div className="mb-6 text-center">
          <Addpopup onAddEvent={handleAddEvent} />
        </div>

        {events.length === 0 ? (
          <p className="text-center text-gray-200 text-lg">
            No events to display.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map(({ id, title, date, location, image }) => (
              <div
                key={id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                {image}
                <div className="bg-gradient-to-r from-blue-100 to-indigo-200 p-5">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-700">
                    <strong>Date:</strong> {date}
                  </p>
                  <p className="text-sm text-gray-700 mb-4">
                    <strong>Location:</strong> {location}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleModify(id)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md shadow-md"
                    >
                      Modify
                    </button>
                    <button
                      onClick={() => handleDelete(id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md shadow-md"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleView(id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md shadow-md"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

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
