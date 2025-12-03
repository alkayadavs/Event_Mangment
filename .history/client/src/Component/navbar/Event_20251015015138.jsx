import { useState } from "react";
import NavbarH from "./NavbarH";

export default function Event()
 {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Music Festival",
      date: "2025-12-05",
      location: "New York",
      image: (
        <img
        src="/public/music.jpg"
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
        src="/public/confr.jpg"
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
        src="/public/arts.jpg"
        alt="Art Exhibition"
        className="w-full h-40 object-cover mb-2 rounded"
        />
      )
    },
  ]);
 const [showPopup, setShowPopup] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newLocation, setNewLocation] = useState("");
 const addEvent = () => {
    if (newTitle && newDate && newLocation) {
      const newEvent = {
        id: events.length + 1,
        title: newTitle,
        date: newDate,
        location: newLocation,
        image: "/default.jpg", // You can customize this or allow image upload
      };
      setEvents([...events, newEvent]);
      setShowPopup(false);
      // Clear inputs
      setNewTitle("");
      setNewDate("");
      setNewLocation("");
    } else {
      alert("Please fill all fields");
    }
  };
  

  const handleCreate = () => {
    alert("Implement event creation workflow.");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const handleModify = (id) => {
    alert(`Implement modification workflow for event ID: ${id}`);
  };

  const handleView = (id) => {
    alert(`Show details of event ID: ${id}`);
  };

  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
        <NavbarH />
        <div className="max-w-6xl mx-auto p-6">
          <h1 className="text-4xl text-white font-bold mb-6 text-center">
            Your Events
          </h1>
          <div className="mb-4 text-center">
            <button
              onClick={() => setShowPopup(true)}

              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-md font-semibold"
            >
              Create New Event
            </button>
          </div>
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
                    <div className="">
                      {" "}
                      {image}
                      <h3 className="text-2xl font-bold mb-2">{title}</h3>
                      <p className="text-sm text-gray-600">
                        <strong>Date:</strong> {date}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Location:</strong> {location}
                      </p>
                    </div>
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
      </div>
    </>
  );
}
