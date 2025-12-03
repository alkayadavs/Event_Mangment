import { useState } from "react";
import NavbarH from "../navbar/NavbarH";
import Button from "../navbar/button/Button";
import Signup from "./signup";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };
  const navigate = useNavigate();
  const handlesignup = () => {
    navigate("/signup");
    console.log("Button clicked, navigating to /login");
  };

  return (
    <>
      {/* navigation */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
        <NavbarH />

        {/*  header for login*/}
        <main className="flex flex-1 flex-col items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
              Login to Eventify
            </h2>

            {/* email page  */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>

                {/* password page  */}
                <label className="block text-gray-700 font-semibold mb-2">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* buttonfor submit email password */}
              <Button
                type="submit"
                className="w-full bg-purple-600 text-white py-3 rounded-full font-bold text-lg shadow-lg hover:bg-purple-700 transition"
              >
                Log In
              </Button>
            </form>

            <p className="text-gray-600 text-center mt-6">
              Don't have an account?
              
              {/* go to signup page  */}
              <span
                onClick={handleSignup}
                className="text-purple-600 hover:underline cursor-pointer"
              >
                Sign up
              </span>
            </p>
          </div>
        </main>

        {/* footer */}
        <footer className="text-center text-white py-6 mt-auto">
          © 2025 Eventify. All Rights Reserved.
        </footer>
      </div>
    </>
  );
}
