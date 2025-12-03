import React from 'react'
import { BrowserRouter as Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
        <nav>
            <ul>
                <li>
                    <Link to="/contact">Contact</Link>

                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/event">Event</Link>  
                
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
                <li>
                    <Link to="/login">Login</Link>
                </li>
            </ul>
        </nav>
      
    </div>
  )
}
