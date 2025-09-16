import React from 'react';
import './index.css';

export default function SearchBar({ value, onChange }){
  return (
    <input className="search-input" placeholder="Search by name..." value={value} onChange={e=>onChange(e.target.value)} />
  )
}
