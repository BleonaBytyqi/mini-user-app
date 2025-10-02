import React from 'react';

function UserList({ users, onUserClick, onDeleteUser, onEditUser }) {
  return (
    <table style={{ margin: '20px auto', width: '90%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Company</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id} style={{ borderBottom: '1px solid #ccc' }}>
            <td onClick={() => onUserClick(u)} style={{ cursor: 'pointer' }}>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.company?.name}</td>
            <td>
              <button onClick={() => onEditUser(u)}>Edit</button>
              <button onClick={() => onDeleteUser(u.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
