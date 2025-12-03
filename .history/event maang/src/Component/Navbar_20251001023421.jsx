import React from "react";
import {BrowserRouter as Route,links , Routes, Link, } from "react-router-dom";
function Navbar(){
    return(
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/event">Event</Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
                <li>
                    <Link to ="/login">Longin</Link>
                </li>
            </ul>
        </nav>
    )
}