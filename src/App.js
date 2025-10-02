
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AddUserForm from './components/AddUserForm';
import UserList from './components/UserList';
import UserDetails from './components/UserDetails';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  
  const addUser = (user) => setUsers([user, ...users]);

  
  const deleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    if (selectedUser?.id === id) setSelectedUser(null);
  };

  
  const editUser = (user) => setEditingUser(user);

  
  const updateUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setEditingUser(null);
  };

  
  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (a.name < b.name) return sortAsc ? -1 : 1;
    if (a.name > b.name) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div>
      <Header />
      <AddUserForm onAddUser={addUser} editingUser={editingUser} onUpdateUser={updateUser} />

      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '5px', width: '200px', marginRight: '10px' }}
        />
        <button onClick={() => setSortAsc(!sortAsc)}>
          Sort {sortAsc ? '↓' : '↑'}
        </button>
      </div>

      <UserList
        users={sortedUsers}
        onUserClick={setSelectedUser}
        onDeleteUser={deleteUser}
        onEditUser={editUser}
      />

      <UserDetails user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}

export default App;
