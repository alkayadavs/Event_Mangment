import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar></Navbar>
     
    </>
  )
}

export default App
