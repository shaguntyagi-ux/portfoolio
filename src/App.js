import logo from './logo.svg';
// import './App.css';
import Home from './components/Home';
import Aboutus from './components/Aboutus';
// import Contact from './components/Contact';
import Skills from './components/Skills';
import Project from "./components/Project"; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import React from 'react';
import { Link } from 'react-router-dom';
// import Design from './components/Design';
// import Develop from './components/Develop';

import  { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    
   < Router basename="/mainportfolio">
   <Navbar/>
   
      <Routes>
        
        <Route path="/" element={<Home />} />         
        <Route path="/about" element={<Aboutus />} />  
   
        <Route path="/Skills" element={<Skills />} />
        <Route path="/Project" element={<Project />} />
        {/* <Route path="/design" element={<Design />} />
        <Route path="/develop" element={<Develop/>} /> */}
      </Routes>
        <Footer/>
      </Router>
  );
}

export default App;
