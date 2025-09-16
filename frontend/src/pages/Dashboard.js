import React, { useContext, useState } from 'react';
import { UsersContext } from '../context/UsersContext';
import UserCard from '../components/UserCard';
import CreateUserForm from '../components/CreateUserForm';
import SearchBar from '../components/SearchBar';

export default function Dashboard(){
  const { users, loading } = useContext(UsersContext);
  const [query, setQuery] = useState('');

  const filtered = users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div style={{display:'flex', gap:16, alignItems:'center', marginBottom:16}}>
        <SearchBar value={query} onChange={setQuery} />
        <CreateUserForm />
      </div>
      {loading ? <p>Loading users...</p> : (
        <div className="grid">
          {filtered.map(user => <UserCard key={user.id} user={user} />)}
        </div>
      )}
    </div>
  )
}
