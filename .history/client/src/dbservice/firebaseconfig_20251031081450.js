import { initializeApp } from "firebase/app";
import {getAuth, createUserWithEmailAndPassword  } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCx41omlS0sfjhhWWCFjWh5_Rm9QhLN5jE",
  authDomain: "eventmg-98217.firebaseapp.com",
  projectId: "eventmg-98217",
  storageBucket: "eventmg-98217.firebasestorage.app",
  messagingSenderId: "386566564099",
  appId: "1:386566564099:web:a863e4d1e9cd681d5d2136",
  measurementId: "G-F6KMB053GF",
  databaseURL: "https://eventmg-98217-default-rtdb.firebaseio.com"
};
// firebaseConfig.js
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID",
  databaseURL: "YOUR_DATABASE_URL"
};
