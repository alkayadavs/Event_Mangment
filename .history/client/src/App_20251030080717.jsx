import { getDatabase, ref, set } from 'firebase/database';
import { Route, Routes } from 'react-router-dom';
import Event from './Component/Navbar/Event';
import Contact from './Component/Navbar/contact';
import Home from './Component/navbar/Home';
import Login from './Component/register/Login';
import './index.css';
import Signup from './Component/register/signup';

import { app } from './dbservice/dbservice';
const db = getDatabase(app);

function App() {
 const putData = () => {
  set(ref(db, 'user/ai'), {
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
        <Route path='/signup' element={<Signup/>}/>
      </Routes>

    
    
    </>
  )
}

export default App
