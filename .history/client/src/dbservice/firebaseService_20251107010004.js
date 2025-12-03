// // firebaseService.js
// import { initializeApp } from "firebase/app";
// import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
// import { getFirestore, doc, setDoc } from "firebase/firestore";
// import { firebaseConfig } from "./firebaseconfig";


// // Initialize Firebase app once
// const app = initializeApp(firebaseConfig);

// // Initialize services
// const auth = getAuth(app);
// const db = getFirestore(app);

// // Sign up function
// const signUpUser = async (name, email, password) => {
//   const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//   const user = userCredential.user;

//   // Save extra user info in Firestore
//   await setDoc(doc(db, "users", user.uid), {
//     name,
//     email,
//   });

//   return user;
// };

// // Export what your components need
// export { auth, db, signUpUser, signInWithEmailAndPassword, signOut, onAuthStateChanged };

//  = await createUserWithEmailAndPassword(auth, email, password);
//   const user = userCredential.user;

//   // Save additional user information in Firestore using user UID as doc id
//   await setDoc(doc(db, "users", user.uid), {
//     name,
//     email,
//   });

//   return user;
// };

// // Export Firebase app, auth, db, and helper functions
// export { app, auth, db, signUpUser, signInWithEmailAndPassword, signOut, onAuthStateChanged };

// // firebaseService.js
// import { initializeApp } from "firebase/app";
// import {
//   getAuth,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";
// import { getFirestore, doc, setDoc } from "firebase/firestore";
// import { firebaseConfig } from "./firebaseconfig"; // Adjust path if needed

// // Initialize Firebase app once
// const app = initializeApp(firebaseConfig);

// // Initialize Firebase services
// const auth = getAuth(app);
// const db = getFirestore
// re(app);

// /**
//  * Register a new user with email and password,
//  * then save extra user info (name, email) to Firestore.
//  * @param {string} name  - User's full name
//  * @param {string} email - User's email address
//  * @param {string} password - User's chosen password
//  * @returns {Promise<User>} Firebase User object
//  */
// const signUpUser = async (name, email, password) => {
//   const userCredential



// firebaseService.js


// firebaseService.js

import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getDatabase, ref, set } from "firebase/database";
import { firebaseConfig } from "./firebaseconfig"; // Ensure this exports firebaseConfig properly

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const realtimeDb = getDatabase(app);

// ✅ Signup user and save data to Realtime DB
export async function signUpUser(name, email, password) {
  try {
    // 1️⃣ Create user using Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2️⃣ Save user details in Firestore
    await setDoc(doc(db, "users", user.uid), {
      name,
      email,
      createdAt: new Date().toISOString(),
    });

    // 3️⃣ Also save in Realtime Database (optional but helpful)
    const userRef = ref(realtimeDb, `users/${user.uid}`);
    await set(userRef, {
      name,
      email,
      createdAt: new Date().toISOString(),
    });

    console.log("✅ User created & saved successfully:", user.uid);
    return user;
  } catch (error) {
    console.error("❌ Signup error:", error.message);
    throw error;
  }
}

// ✅ Signin user
export async function signInUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("✅ User signed in:", userCredential.user.uid);
    return userCredential.user;
  } catch (error) {
    console.error("❌ Signin error:", error.message);
    throw error;
  }
}

// ✅ Signout user
export async function signOutUser() {
  try {
    await signOut(auth);
    console.log("✅ User signed out successfully");
  } catch (error) {
    console.error("❌ Signout error:", error.message);
    throw error;
  }
}

// ✅ Export everything needed
export {
  app,
  auth,
  db,
  realtimeDb,
  onAuthStateChanged,
};

