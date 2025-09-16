import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UserDetails from './pages/UserDetails';
import './App.css';

export default function App(){
  return (
    <div className="container">
      <header className="header">
        <h1><Link to="/" className="link">User Dashboard</Link></h1>
        <nav>
          <Link to="/" className="link">Home</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </div>
  )
}
