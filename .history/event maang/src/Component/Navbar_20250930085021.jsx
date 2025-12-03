import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Optional: for custom styles

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">EventMaang</Link>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to="/events">Events</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
                <li>
                    <Link to="/login">Login</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;