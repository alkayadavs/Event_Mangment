import NavbarH from "./NavbarH";
import Button from "./button/Button";
import { useNavigate } from "react-router-dom";
import Event from "./Event";
export default function Home() {

  const handleClick = () => {
    navigate("/event");  // navigate to the event page route
    console.log("Button clicked, navigating to /event");
    
  };

  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
        <NavbarH />

        <main className="flex flex-1 flex-col items-center justify-center text-center">
          <h2 className="text-5xl text-white font-bold mb-4 drop-shadow-lg">
            Create & Discover Amazing Events
          </h2>
          <p className="text-white text-lg mb-8 max-w-xl">
            Plan, organize, and manage events effortlessly. Find your next
            event, book tickets, or showcase your own event to a vibrant
            community!
          </p>
          <div>
            {/* <Button
            type="submit"
            className="bg-yellow-400 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-yellow-500 transition">
              Explore Events
            </Button> */}
            <button
            onclick={handleClick}
            type="submit"
            className="ml-4 bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-purple-200 transition">
            Create Event
            </button>
          </div>
        </main>
        <footer className="text-center text-white py-6 mt-auto">
          © 2025 Eventify. All Rights Reserved.
        </footer>
      </div>
    </>
  );
}
