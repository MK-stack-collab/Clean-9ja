import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">🧹 CleanNaija Waste</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/request">Request Pickup</Link>
        <Link to="/schedule">Schedule</Link>
      </div>
    </nav>
  );
}