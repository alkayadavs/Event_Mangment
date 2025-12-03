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
      image: "/music.jpg",
    },
    {
      id: 2,
      title: "Tech Conference",
      date: "2025-11-20",
      location: "San Francisco",
      image: "/confr.jpg",
    },
    {
      id: 3,
      title: "Art Exhibition",
      date: "2025-10-30",
      location: "Los Angeles",
      image: "/arts.jpg",
    },
  ]);

  const [editingEvent, setEditingEvent] = useState(null);

  const handleAddEvent = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  const handleUpdateEvent = (updatedEvent) => {
    const updatedList = events.map((event) =>
      event.id === updatedEvent.id ? updatedEvent : event
    );
    setEvents(updatedList);
    setEditingEvent(null);
    alert("✅ Event updated successfully!");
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
    const event = events.find((e) => e.id === id);
    alert(`📅 ${event.title}\nDate: ${event.date}\nLocation: ${event.location}`);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 min-h-screen flex flex-col">
      <NavbarH />

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-5xl text-white font-bold mb-8 text-center drop-shadow-lg">
          🌟 Event Management Dashboard
        </h1>

        <div className="mb-6 text-center  ">
          <Addpopup onAddEvent={handleAddEvent} />
        </div>

        {events.length === 0 ? (
          <p className="text-center text-gray-200 text-lg">
            No events yet. Start by adding one!
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
            {events.map(({ id, title, date, location, image }) => (
              // <div
              //   key={id}
              //   className="bg-white bg-opacity-10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              // >

                <div
  key={id}
// className=" bg-white/10 hover:shadow-2xl border border-white/20 text-white"
// className="bg-gray-100 text-gray-900 shadow-lg border border-gray-200"
className="bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 text-white hover:scale-105 hover:shadow-2xl transition-transform duration-300"
// className="bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 text-white rounded-2xl shadow-xl border border-white/20 transition-transform transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl duration-300"
  // className="bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 text-white rounded-2xl shadow-xl border border-white/20 transition-transform transform hover:scale-105 hover:shadow-2xl duration-300"
//className="bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 text-white rounded-2xl shadow-lg border border-white/20 
// transition-transform transform hover:scale-105 hover:shadow-2xl duration-300 relative z-10"



  // className="relative bg-white bg-opacity-10 backdrop-blur-md border border-white/20 rounded-2xl  hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
>

                <img
                  src={image}
                  alt={title}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />

                <div className="p-5 text-white">
                  <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-gray-200">
                    <strong>Date:</strong> {date}
                  </p>
                  <p className="text-sm text-gray-200 mb-4">
                    <strong>Location:</strong> {location}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleModify(id)}
                      className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-3 py-2 rounded-md shadow-md hover:shadow-lg transition-all"
                    >
                      ✏️ Modify
                    </button>
                    <button
                      onClick={() => handleDelete(id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-2 rounded-md shadow-md hover:shadow-lg transition-all"
                    >
                      🗑️ Delete
                    </button>
                    <button
                      onClick={() => handleView(id)}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-3 py-2 rounded-md shadow-md hover:shadow-lg transition-all"
                    >
                      👁️ View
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
