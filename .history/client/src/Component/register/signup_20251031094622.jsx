// import NavbarH from "../navbar/NavbarH";
// import Button from "../navbar/button/Button";
// import { useState } from "react";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log({ name, email, password });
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

import { useState } from "react";
import { signUpUser } from "../../dbservice/firebaseService";
import { app, db, auth } from "../../dbservice/firebaseService";
import NavbarH from "../navbar/NavbarH";
import Button from "../navbar/button/Button";


// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await signUpUser(name, email, password);
//       alert("User registered successfully!");
//       // clear or navigate as needed
//     } catch (error) {
//       alert("Error signing up: " + error.message);
//     }
//   };

const signUpUser = async (name, email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  console.log('User UID:', user.uid);
  console.log('Data to save:', { name, email });

  try {
    await setDoc(doc(db, "users", user.uid), { name, email });
    console.log('User data saved successfully');
  } catch (error) {
    console.error('Error saving user data:', error);
    throw error; // rethrow to be caught in component
  }

  return user;
};

  return (
    <>
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen flex flex-col">
        <NavbarH />
        <main className="flex flex-1 flex-col items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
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
                className="w-full bg-purple-600 text-white py-3 rounded-full font-bold text-lg shadow-lg hover:bg-purple-700 transition"
              >
                Sign Up
              </Button>
            </form>
            <p className="text-gray-600 text-center mt-6">
              Already have an account?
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
    </>
  );
}

// JSX for form with inputs and submit button
