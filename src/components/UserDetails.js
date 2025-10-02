import React from 'react';

function UserDetails({ user, onClose }) {
  if (!user) return null; // Mos shfaq asgjë nëse nuk ka user

  const modalStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const contentStyle = {
    background: 'white',
    padding: '20px',
    borderRadius: '8px',
    width: '300px'
  };

  const buttonStyle = {
    marginTop: '10px',
    padding: '5px 10px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#007BFF',
    color: 'white'
  };

  return (
    <div style={modalStyle}>
      <div style={contentStyle}>
        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Company:</strong> {user.company?.name}</p>
        <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
        <p><strong>Website:</strong> {user.website || 'N/A'}</p>
        <p><strong>Address:</strong> {user.address ? `${user.address.street}, ${user.address.city}` : 'N/A'}</p>
        <button style={buttonStyle} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default UserDetails;
