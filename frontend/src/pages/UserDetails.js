import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UsersContext } from '../context/UsersContext';

export default function UserDetails(){
  const { id } = useParams();
  const { users } = useContext(UsersContext);
  const user = users.find(u => String(u.id) === String(id));

  if(!user) return (
    <div>
      <p>User not found.</p>
      <p><Link to="/">Back to dashboard</Link></p>
    </div>
  );

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>

      <h3>Address</h3>
      <p>{user.address?.street}, {user.address?.suite}</p>
      <p>{user.address?.city} - {user.address?.zipcode}</p>

      <h4>Geo</h4>
      <p>Lat: {user.address?.geo?.lat} | Lng: {user.address?.geo?.lng}</p>

      <p><Link to="/">Back to dashboard</Link></p>
    </div>
  );
}
