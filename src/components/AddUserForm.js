import React, { useState, useEffect } from 'react';

function AddUserForm({ onAddUser, editingUser, onUpdateUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [company, setCompany] = useState('');

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name || '');
      setEmail(editingUser.email || '');
      setPhone(editingUser.phone || '');
      setWebsite(editingUser.website || '');
      setCompany(editingUser.company?.name || '');
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    const newUser = {
      id: editingUser ? editingUser.id : Date.now(),
      name,
      email,
      phone,
      website,
      company: { name: company },
      address: editingUser?.address || { street: 'N/A', city: 'N/A' }
    };

    if (editingUser) onUpdateUser(newUser);
    else onAddUser(newUser);

    setName(''); setEmail(''); setPhone(''); setWebsite(''); setCompany('');
  };

  const formStyle = {
    textAlign: 'center',
    marginTop: '10px',
    background: '#fff',
    padding: '10px',
    borderRadius: '8px',
    display: 'inline-block'
  };

  const inputStyle = {
    padding: '5px',
    margin: '5px 2px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  const buttonStyle = {
    padding: '5px 10px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007BFF',
    color: 'white',
    cursor: 'pointer'
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
      <input type="text" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} />
      <input type="text" placeholder="Website" value={website} onChange={e => setWebsite(e.target.value)} style={inputStyle} />
      <input type="text" placeholder="Company" value={company} onChange={e => setCompany(e.target.value)} style={inputStyle} />
      <button type="submit" style={buttonStyle}>{editingUser ? 'Update User' : 'Add User'}</button>
    </form>
  );
}

export default AddUserForm;
