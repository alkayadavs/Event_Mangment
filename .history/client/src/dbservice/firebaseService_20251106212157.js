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

import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { firebaseConfig } from "./firebaseconfig"; // Make sure this file exports firebaseConfig

// Initialize Firebase app once
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const realtimeDb = getDatabase(app);

// Export all initialized Firebase services
export {
  app,
  auth,
  db,
  realtimeDb,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
};
