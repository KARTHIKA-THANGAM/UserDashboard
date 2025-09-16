import React, { useState, useContext } from 'react';
import { UsersContext } from '../../context/UsersContext';
import './index.css';

export default function CreateUserForm(){
  const { addUser } = useContext(UsersContext);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:{name:''} });

  const submit = (e) => {
    e.preventDefault();
    if(!form.name) return alert('Name required');
    addUser(form);
    setForm({ name:'', email:'', phone:'', company:{name:''} });
    setOpen(false);
  }

  return (
    <div className="create-container">
      <button onClick={() => setOpen(s => !s)} className="create-btn">{open ? 'Close' : 'Create New User'}</button>
      {open && (
        <form className="create-form" onSubmit={submit}>
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
          <input placeholder="Company" value={form.company.name} onChange={e=>setForm({...form, company:{name:e.target.value}})} />
          <button type="submit">Add</button>
        </form>
      )}
    </div>
  )
}
