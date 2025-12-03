import Navbar from './Component/Navbar/Navbar'
import React from 'react'
import { BrowserRouter as Link,Router,Routes,Route} from 'react-router-dom'

function App() {

  return (
    <>
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<h1>hello home</h1>}/>
        <Route path='/event' element={<h1>hello event</h1>}/>
        <Route path='/contact' element={<h1>hello contact</h1>}/>
        <Route path='/login' element={<h1>heloo login</h1>}/>
      </Routes>

    </Router>
    
     
    </>
  )
}

export default App
