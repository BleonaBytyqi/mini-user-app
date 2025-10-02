import React from 'react';

const headerStyle = {
  textAlign: 'center',
  marginTop: '20px',
  color: '#333',
  fontFamily: 'Arial, sans-serif',
  fontSize: '28px'
};

function Header() {
  return (
    <h1 style={headerStyle}>
      Mini User App
    </h1>
  );
}

export default Header;
