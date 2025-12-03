// import { initializeApp } from "firebase/app";
// import {getAuth, createUserWithEmailAndPassword  } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";


// const firebaseConfig = {
//   apiKey: "AIzaSyCx41omlS0sfjhhWWCFjWh5_Rm9QhLN5jE",
//   authDomain: "eventmg-98217.firebaseapp.com",
//   projectId: "eventmg-98217",
//   storageBucket: "eventmg-98217.firebasestorage.app",
//   messagingSenderId: "386566564099",
//   appId: "1:386566564099:web:a863e4d1e9cd681d5d2136",
//   measurementId: "G-F6KMB053GF",
//   databaseURL: "https://eventmg-98217-default-rtdb.firebaseio.com"
// };
// const firebaseapp = initializeApp(firebaseConfig);
// // const auth = getAuth(firebaseapp);


// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// export { auth, db ,app};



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

