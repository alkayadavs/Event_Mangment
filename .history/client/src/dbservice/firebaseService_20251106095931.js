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



// firebaseService.js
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
// const db = getFirestore(app);

// /**
//  * Register a new user with email and password,
//  * then save extra user info (name, email) to Firestore.
//  * @param {string} name  - User's full name
//  * @param {string} email - User's email address
//  * @param {string} password - User's chosen password
//  * @returns {Promise<User>} Firebase User object
//  */
// const signUpUser = async (name, email, password) => {
//   const userCredential = await createUserWithEmailAndPassword(auth, email, password);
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

// dbservice/firebaseAuthService.js
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebaseService";

// SIGN UP USER
export const signUpUser = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Save additional user info in Firestore
    await setDoc(doc(db, "users", uid), {
      name,
      email,
      createdAt: new Date(),
    });

    return userCredential;
  } catch (error) {
    console.error("Error in signUpUser:", error);
    throw error;
  }
};

// SIGN IN USER
export const signInUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential;
  } catch (error) {
    console.error("Error in signInUser:", error);
    throw error;
  }
};

// SIGN OUT USER
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error in signOutUser:", error);
    throw error;
  }
};
