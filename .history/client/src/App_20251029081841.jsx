import { Route, Routes } from 'react-router-dom';
import Event from './Component/Navbar/Event';
import Contact from './Component/Navbar/contact';
import Home from './Component/navbar/Home';
import Login from './Component/navbar/Login';
import './index.css';
import {getDatabase, ref, set } from firebase/database;
import { getDatabase, ref, set } from 'firebase/database';

import {app} from './dbservice/dbservice';
 const db = getdatabase(app);

function App() {
 const putData = () => {
  set(ref(db, 'users/001'), {
    username: 'alka',
    email: 'emaol@',
    profile_picture: 'imageUrl'
  })
 }
  return (
    <>
    <button onClick={putData}>click</button>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/event' element={<Event/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>

    
    
    </>
  )
}

export default App
