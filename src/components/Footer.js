import React from 'react'
import '../css/footer.css'
import x1 from '../Images/facebooklogo1.png'
import x2 from '../Images/instalogo.png'
import x3 from '../Images/linkdinlogo.png'
import x4 from '../Images/phone_logo-removebg-preview.png'
import x5 from '../Images/gmail_logo-removebg-preview.png'

export default function Footer() {
  return (
    <div>
     
        <footer>
      
        <div className="fotdiv1">
          <h4>Let's Stay Connected
          </h4>
          <p>Keep the conversation going.Follow me on social media for the latest updates!</p>
          <div className="fotdivch1"> 
           <a href=""><img src={x1} alt="" width="30px " height="30px"/></a> <a href="https://www.instagram.com/shagun_tyagi_khindora/?hl=en"><img src={x2} alt="" width="35px " height="35px" style={{marginLeft: "20px" }}className="insta" /></a> <a href="https://www.linkedin.com/in/shagun-tyagi-tyagi-4313b1341/"> <img src={x3}alt="" width="30px " height="30px" style={{marginLeft: "20px" }} /></a> 
          </div>
          <h4>Profile Overview </h4>
          {/* <!-- <p>Experience</p> --> */}
          <p>Education</p>
          <p>Blog</p>
          <p>Reviews</p>
          
        </div>
        <div className="fotdiv2">
         <h4>Top Projects</h4>
         <p>Pills Madicine Webpage</p>
         <p>Mussleblage Webpage</p>
         <h4>React To Me</h4>
         <div>
          <p> <img src={x4} alt="" className="phone"/> +91 7017601662</p> 
         </div>
         <div>
           <p> <img src={x5} alt="" className="phone"/>shaguntyagityagi@gmail.com</p>
         </div>
        
        </div>
    </footer>
   
    </div>
  )
}
