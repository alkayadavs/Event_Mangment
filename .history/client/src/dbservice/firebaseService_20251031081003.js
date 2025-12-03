
// firebaseService.js
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig"; // Your config file or inline config

// Initialize Firebase app once
const app = initializeApp(firebaseConfig);

// Firebase services instances
const auth = getAuth(app);
const db = getFirestore(app);

// Signup function
const signUpUser = async (name, email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Save additional user info in Firestore
  await setDoc(doc(db, "users", user.uid), {
    name: name,
    email: email,
  });

  return user;
};

// Export auth, db, and functions for use in components
export { auth, db, signUpUser, signInWithEmailAndPassword, signOut, onAuthStateChanged };

