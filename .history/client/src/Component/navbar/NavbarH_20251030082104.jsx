import { Link } from "react-router-dom";
export default function NavbarH() {
  return (
    <header className="flex justify-between items-center p-5">
      <h1 className="text-white text-3xl font-bold">Eventify</h1>
      <nav>
        <Link to="/" className="text-white hover:bg-blue-700 px-3 py-2 rounded">Home</Link>
        <Link to="/contact" className="text-white hover:bg-blue-700 px-3 py-2 rounded">Contact</Link>
        <Link to="/login" className="text-white hover:bg-blue-700 px-3 py-2 rounded">Login</Link>
        <Link to="/event" className="text-white hover:bg-blue-700 px-3 py-2 rounded">Event</Link>
        <p className="text-gray-600 text-center mt-6">
  Don't have an account?
  <span
    onClick={handleSignup}
    className="text-purple-600 hover:underline cursor-pointer"
  >
    Sign up
  </span>
</p>


      </nav>
    </header>
  );
}


