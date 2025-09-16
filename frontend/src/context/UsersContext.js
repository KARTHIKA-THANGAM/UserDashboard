import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UsersContext = createContext();

export function UsersProvider({ children }){
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if(mounted){
          setUsers(res.data);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
    return () => mounted = false;
  }, []);

  const addUser = (user) => {
    // Add a simple id: use current time + length
    const id = Date.now();
    setUsers(prev => [{ ...user, id }, ...prev]);
  };

  return (
    <UsersContext.Provider value={{ users, setUsers, addUser, loading }}>
      {children}
    </UsersContext.Provider>
  )
}
