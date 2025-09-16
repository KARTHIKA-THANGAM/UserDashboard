import React from 'react';
import { Link } from 'react-router-dom';
import './index.css';

export default function UserCard({ user }){
  return (
    <div className="card user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p><small>{user.company?.name}</small></p>
      <Link to={`/user/${user.id}`} className="link">View details</Link>
    </div>
  )
}
