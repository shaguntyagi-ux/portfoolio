import React from 'react'
import '../css/navbar.css'
import x1 from '../Images/img3.jpg'
import { Link } from 'react-router-dom';

export default function Navbar() {
  
  return (
    <div>
       <nav className="navbar navbar-expand-lg color">
        <div className="container-fluid">
          <a className="navbar-brand" href="#"><img src={x1} alt="" height="50px"/></a>
          <button className="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" 
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
              {/* <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul> */}
            
              <li className="nav-item">
             <Link to='/' className="nav-link active" aria-current="page" >Home</Link>
              </li>
                <li className="nav-item">
              <Link to='/Skills' className="nav-link" >Skills</Link>
              </li>
               <li className="nav-item">
              <Link to='/Project' className="nav-link"  >Project</Link>
              </li>
              <li className="nav-item">
               <Link to="/about" className="nav-link"  >About Us</Link>
              </li>
            
            
                 
          </div>
        </div>
      </nav>
      
    </div>
  )
}
