// import React from 'react'
// import Navbar from './Navbar'
// import '../css/home.css'
// import { useState } from 'react'
// import x2 from '../Images/phto 1.jpg'
// import x3 from '../Images/phto 2.jpg'
// import x4 from '../Images/phto3.jpeg'
// import x5 from '../Images/ptho3.webp'
// import { Link } from 'react-router-dom'



// export default function Project() {
//     const [activeSection, setActiveSection] = useState("Project");
//   return (
//     <div>
//  <div className='container-3'>
//         <h1 style={{textAlign:'center',color:'white',marginBottom:'40px'}}>My Projects</h1>
//         <div className='container-31'>
//          <button onClick={() => setActiveSection("Project")}>All</button>
//         <button onClick={() => setActiveSection("develop")}>Developed</button>
//         <button onClick={() => setActiveSection("design")}>Design</button>
//         </div>
//           <div className='container-32'>
//         {activeSection === "Project" && (
//           <>
//             <img src={x2} alt="" />
//             <img src={x3} alt="" />
//             <img src={x4} alt="" />
//             <img src={x5} alt="" />
//           </>
//         )}
// {activeSection === "design" && (
//           <>
//             <img src={x2} alt="" />
//             <img src={x3} alt="" />
//             <img src={x4} alt="" />
           
//           </>
//         )}   {/* 👈 Develop Component Render */}
//        {activeSection === "develop" && (
//           <>
            
//             <img src={x5} alt="" />
//           </>
//         )}
//         </div>
        

        
//        </div>
       
//     </div>
//   )
// }

 

import React, { useState } from 'react'
import Navbar from './Navbar'
import '../css/home.css'
import x2 from '../Images/phto 1.jpg'
import x3 from '../Images/phto 2.jpg'
import x4 from '../Images/phto3.jpeg'
import x5 from '../Images/ptho3.webp'
import { Link } from 'react-router-dom'



export default function Project() {
  const [activeSection, setActiveSection] = useState("Project");
const [activeButton, setActiveButton] = useState("");

  // 👇 images ke saath link add kar diya
  const projects = [
    { img: x2, link: "https://shaguntyagi-ux.github.io/ecommerce/" , projectname: "Ecommerce Website" },
    { img: x3, link: "https://example.com/project2", projectname: "Portfolio Website" },
    { img: x4, link: "https://example.com/project3", projectname: "Blog Website" },
    { img: x5, link: "https://shaguntyagi-ux.github.io/alls/", projectname: "news website" }
  ];

  return (
    <div>
      <div className='container-3'>
        <h1 style={{ textAlign: 'center', color: 'white', marginBottom: '40px' }}>My Projects</h1>
        <div className='container-31'>
          <button onClick={() => {setActiveSection("Project") }}  >All</button>
          <button onClick={() => setActiveSection("develop")}>Developed</button>
          <button onClick={() => setActiveSection("design")}>Design</button>
        </div>

        <div className='container-32'>
          {activeSection === "Project" && (
            projects.map((item, i) => (
              <div className="image-card" key={i}>
                <img src={item.img} alt="" />
                 <p className="p" style={{color:'white'}}>{item.projectname}</p>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="visit-btn">
                  Visit
                </a>
              </div>
            ))
          )}

          {activeSection === "design" && (
            <>
              <div className="image-card">
                <img src={x2} alt="" />
                <p className="p" style={{color:'white'}}>Ecommerce website</p>
                <a href="#" className="visit-btn">Visit</a>
              </div>
              <div className="image-card">
                <img src={x3} alt="" />
                       <p className="p" style={{color:'white'}}>Portfolio website</p>
                <a href="#" className="visit-btn">Visit</a>
              </div>
              <div className="image-card">
                <img src={x4} alt="" />
                       <p className="p" style={{color:'white'}}>Blog website</p>
                <a href="#" className="visit-btn">Visit</a>
              </div>
            </>
          )}

          {activeSection === "develop" && (
            <div className="image-card">
              <img src={x5} alt="" />
                     <p className="p" style={{color:'white'}}>news website</p>
              <a href="https://shaguntyagi-ux.github.io/alls/" className="visit-btn">Visit</a>
            </div>
          )}
        </div>
      </div>
    </div>
 
  )
     
}