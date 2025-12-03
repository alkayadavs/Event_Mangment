// import { getDatabase, ref, set } from 'firebase/database';
import { Route, Routes } from 'react-router-dom';
import Event from './Component/Navbar/Event';
import Contact from './Component/Navbar/contact';
import Home from './Component/navbar/Home';
import Login from './Component/register/Login';
import Signup from './Component/register/signup';

import { app, db as firestoreDb, auth } from "./dbservice/firebaseService"; // firestoreDb renamed
const realtimeDb = getDatabase(app); // realtimeDb renamed

function App() {
  // Example function to write data to Realtime Database  
  const putData = () => {
    const dataRef = ref(realtimeDb, 'testData'); // specify your path  
    set(dataRef, {
      message: 'Hello from React Realtime DB!'
    })
      .then(() => {
        alert('Data written successfully to Realtime Database.');
      })
      .catch((error) => {
        console.error('Error writing data:', error);
        alert('Failed to write data: ' + error.message);
      });
  };

  return (
    <>
      <button onClick={putData}>click</button>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/event' element={<Event />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
