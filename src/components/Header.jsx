// src/Header.js
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav>
      {/* Link takes the URL path in the 'to' attribute */}
      <Link to="/">Home</Link>
      {' | '}
      <Link to="/about">About</Link>
      {' | '}
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
 
export default Header;