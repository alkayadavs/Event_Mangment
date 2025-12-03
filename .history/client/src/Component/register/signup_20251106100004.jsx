// // import NavbarH from "../navbar/NavbarH";
// // import Button from "../navbar/button/Button";
// // import { useState } from "react";

// // export default function Signup() {
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log({ name, email, password });
// //   };

// //   return (
// //     <>
// //       <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
// //         <NavbarH />
// //         <main className="flex flex-1 flex-col items-center justify-center">
// //           <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
// //             <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
// //               Create your Eventify account
// //             </h2>
// //             <form onSubmit={handleSubmit} className="space-y-6">
// //               <div>
// //                 <label className="block text-gray-700 font-semibold mb-2">
// //                   Name
// //                 </label>
// //                 <input
// //                   type="text"
// //                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
// //                   value={name}
// //                   onChange={(e) => setName(e.target.value)}
// //                   required
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-gray-700 font-semibold mb-2">
// //                   Email Address
// //                 </label>
// //                 <input
// //                   type="email"
// //                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
// //                   value={email}
// //                   onChange={(e) => setEmail(e.target.value)}
// //                   required
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-gray-700 font-semibold mb-2">
// //                   Password
// //                 </label>
// //                 <input
// //                   type="password"
// //                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
// //                   value={password}
// //                   onChange={(e) => setPassword(e.target.value)}
// //                   required
// //                 />
// //               </div>
// //               <Button
// //                 type="submit"
// //                 className="w-full bg-purple-600 text-white py-3 rounded-full font-bold text-lg shadow-lg hover:bg-purple-700 transition"
// //               >
// //                 Sign Up
// //               </Button>
// //             </form>
// //             <p className="text-gray-600 text-center mt-6">
// //               Already have an account?
// //               <a href="/login" className="text-purple-600 hover:underline">
// //                 Log in
// //               </a>
// //             </p>
// //           </div>
// //         </main>
// //         <footer className="text-center text-white py-6 mt-auto">
// //           © 2025 Eventify. All Rights Reserved.
// //         </footer>
// //       </div>
// //     </>
// //   );
// // }

// import { useState } from "react";
// import { signUpUser } from "../../dbservice/firebaseService";
// import { app, db, auth } from "../../dbservice/firebaseService";
// import NavbarH from "../navbar/NavbarH";
// import Button from "../navbar/button/Button";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//     const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (loading) return; // prevent multiple submits
//     setLoading(true);
//     try {
//       await signUpUser(name, email, password);
//       alert("User registered successfully!");
//       console.log({ name, email, password });
//        await signUpUser(name, email, password);
//       alert("User registered successfully!");
//       setName("");
//       setEmail("");
//       setPassword("");
//       navigate("/login");
//       // clear or navigate as needed
//     } catch (error) {
//       alert("Error signing up: " + error.message);
//     }
//     finally {
//       setLoading(false);
//     }
  
//   };

//   return (
//     <>
//       <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
//         <NavbarH />
//         <main className="flex flex-1 flex-col items-center justify-center">
//           <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
//             <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
//               Create your Eventify account
//             </h2>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-gray-700 font-semibold mb-2">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 className="w-full bg-purple-600 text-white py-3 rounded-full font-bold text-lg shadow-lg hover:bg-purple-700 transition"
//               >

//                 Sign Up
//               </Button>
//             </form>




//             {/* add acount */}
//             <p className="text-gray-600 text-center mt-6">
//               Already have an account?
//               <a href="/login" className="text-purple-600 hover:underline">
//                 Log in
//               </a>
//             </p>
//           </div>
//         </main>
//         <footer className="text-center text-white py-6 mt-auto">
//           © 2025 Eventify. All Rights Reserved.
//         </footer>
//       </div>
//     </>
//   );
// }

// // JSX for form with inputs and submit button
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpUser } from "../../dbservice/firebaseService"; // your firebase helper
import NavbarH from "../navbar/NavbarH";
import Button from "../navbar/button/Button";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // prevent multiple submits
    setLoading(true);

    try {
      // ✅ Call Firebase signup once
      await signUpUser(name, email, password);

      alert("🎉 User registered successfully!");
      console.log({ name, email, password });

      // ✅ Clear form
      setName("");
      setEmail("");
      setPassword("");

      // ✅ Navigate to login page
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      alert("⚠️ Error signing up: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
      <NavbarH />
      <main className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
            Create your Eventify account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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

            <Button
              type="submit"
              disabled={loading}
              className={`w-full bg-purple-600 text-white py-3 rounded-full font-bold text-lg shadow-lg transition ${
                loading
                  ? "opacity-60 cursor-not-allowed"
                  : "hover:bg-purple-700"
              }`}
            >
              {loading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>

          <p className="text-gray-600 text-center mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-purple-600 hover:underline">
              Log in
            </a>
          </p>
        </div>
      </main>

      <footer className="text-center text-white py-6 mt-auto">
        © 2025 Eventify. All Rights Reserved.
      </footer>
    </div>
  );
}
