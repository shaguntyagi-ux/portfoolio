import React from 'react'
import { useEffect } from 'react';
import Navbar from './Navbar'
import '../css/home.css'
import x1 from '../Images/shaugnprofilephto.png'
// import Footer from './Footer';

import Skills from './Skills';
import Project from './Project';

import AOS from 'aos';
import { Link } from 'react-router-dom';
import { ReactTyped } from "react-typed"; //npm install react-typed

export default function Home() {
    useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
    });
  }, []);
   
  return (
    <div className='main'>
      {/* <Navbar/> */}
       <div className='container-1'>
        <div className='container-11'>
          <div className='container-111'  >
           <img src={x1} alt="" />
           </div>
        </div>


        <div className='container-12' data-aos="fade-left">

       <h1 style={{color: "white",  marginTop: "30px"}}>Hello...I'am <span style={{color: "rgb(25, 225, 239)"}}>Shagun</span></h1>
          <h1 style={{color:"rgb(25,255,239)"}}>Pro<span style={{color: "white"}}>fessional</span></h1>
          <div style={{alignItems:"center",color: "rgb(25, 225, 239)",fontSize:'30px'}}>
          <h4 style={{color:" rgb(85, 80, 80)"}}>Frontend Developer</h4>
          <ReactTyped className='type'
  strings={[
    "Frontend Developer.",
    "Web Designer.",
    "React Developer.",
    "MERN Stack Developer.",
  ]}
  typeSpeed={50}
  backSpeed={30}
  loop
/>
</div>
       <Link to='/about' >  <button className='but1' style={{color:"white",backgroundColor:"blue",width:"100px",height:'30px',border:"none",borderRadius:'20px'}}>Hire me</button></Link> 
         
        </div>


       </div>
       <Skills/>
      
      <Project/>
      
    
    </div>
  )
}
