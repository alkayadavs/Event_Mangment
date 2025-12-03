// AuthComponent.jsx
import React, { useState, useEffect } from 'react';
// import { auth, db } from './firebase';
import {auth ,db,app} from '../../dbservice/firebaseconfig';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function AuthComponent() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);
  
  const handleSignUp = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      // Save additional user data
      await setDoc(doc(db, 'users', uid), { name, email });
      alert('User signed up and data saved!');
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert('User signed in!');
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleSignOut = async () => {
    await signOut(auth);
    alert('User signed out!');
  };
  
  return (
    <div>
      {user ? (
        <div>
          <h2>Hello, {user.email}</h2>
          <button onClick={handleSignOut}>Sign Out</button>
        </div>
      ) : (
        <>
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={handleSignUp}>Sign Up</button>
          <button onClick={handleSignIn}>Sign In</button>
        </>
      )}
    </div>
  );
}
