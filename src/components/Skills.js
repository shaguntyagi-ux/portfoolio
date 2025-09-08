import React from 'react'
import Navbar from './Navbar'
import '../css/home.css'
export default function Skills() {
  return (
    <div>
      {/* <Navbar/> */}
       <div className='container-2'>
       <h1 style={{textAlign:'center',color:'white'}}>My Skills</h1>
       <div className='container-21' >
<div className='frontend'>
<h3>FRONT END</h3>
<div className='skills'>
  <h5>HTML</h5>
  <div className='animate-1' >
    <div className='skill-1'></div>
    </div>
    
</div>
<div className='skills'>
  <h5>CSS</h5>
  <div className='animate-1' >
    <div className='skill-2'></div>
    </div>
    
</div>
<div className='skills'>
  <h5>JACASCRIPT</h5>
  <div className='animate-1' >
    <div className='skill-3'></div>
    </div>
    
</div>
<div className='skills'>
  <h5>REACT.JS</h5>
  <div className='animate-1' >
    <div className='skill-4'></div>
    </div>
    
</div>
</div>
<div className='backend'>
<h3>BACK END</h3>
<div className='skills'>
  <h5>NODE.JS</h5>
  <div className='animate-1' >
    <div className='skill-5'></div>
    </div>
    
</div>
<div className='skills'>
  <h5>EXPRESS.JS</h5>
  <div className='animate-1' >
    <div className='skill-6'></div>
    </div>
    
</div>
</div>
<div className='database'>
<h3>DATABASE</h3>
<div className='skills'>
  <h5>MONGODB</h5>
  <div className='animate-1' >
    <div className='skill-7'></div>
    </div>
    
</div>
</div>
       </div>

       </div>
    </div>
  )
}
