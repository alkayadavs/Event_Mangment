import Navbar from './Component/navbar/NavbarH'
import React from   'react'
import { BrowserRouter as Link,Router,Routes,Route} from 'react-router-dom'
import Home from './Component/Navbar/Home'
import Event from './Component/Navbar/Event'
import Contact from './Component/Navbar/contact'
import Login from './Component/Navbar/login'
import <NavbarH></NavbarH> from './Component/navbar/NavbarH'

function App() {

  return (
    <>
    <Router>
      <Navbar1/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/event' element={<Event/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>

    </Router>
    
    </>
  )
}

export default App
