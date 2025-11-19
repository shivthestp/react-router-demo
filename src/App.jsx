// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header'; 
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="container">
      <Header /> {/* 3. Header component for Navigation */}
      
      {/* 2. Defining the Routes */}
      <Routes>
        {/* Home component renders when URL matches / */}
        <Route path="/" element={<Home />} />
        
        {/* About component renders when URL matches /about */}
        <Route path="/about" element={<About />} />
        
        {/* Contact component renders when URL matches /contact */}
        <Route path="/contact" element={<Contact />} />
        
        {/* * means any other URL (for 404 Not Found page) */}
        <Route path="*" element={<h1>404 Page Not Found</h1>} />
      </Routes>
    </div>
  );
}
 
// (Assuming Home.js, About.js, Contact.js are defined)
export default App;