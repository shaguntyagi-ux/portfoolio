

import React, { useState } from 'react';
import Navbar from './Navbar';
import '../css/about.css';
import axios from 'axios';

export default function Aboutus() {
  // const [resultMessage, setResultMessage] = useState('');

// const onSubmit =  (event) => {
//   event.preventDefault();
//   setResultMessage('Sending...');

  // const formData = new FormData(event.target);
  // const formObject = Object.fromEntries(formData.entries());

  // axios
  //     .post("http://localhost:5000/api/contact", formObject)
  //     .then((response) => {
  //       if (response.data.success) {
  //         setResultMessage("✅ Form submitted successfully!");
  //         event.target.reset();
  //       } else {
  //         setResultMessage(` Error: ${response.data.message}`);
  //       }
  //     })
  //     .catch((error) => {
  //       console.error(error);
  //       setResultMessage(" Failed to send form. Please try again later.");
  //     });
  // };
    const [resultMessage, setResultMessage] = useState("");
 const onSubmit = async (event) => {
    event.preventDefault();
    setResultMessage("Sending...");

    const formData = new FormData(event.target);
    const formObject = Object.fromEntries(formData.entries());

    // ✅ Add your Web3Forms access key here
    const dataToSend = {
      ...formObject,
      access_key: "236f4735-662c-4203-9303-300f28289dff", // replace with your real key
      subject: "New Portfolio Contact",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();

      if (result.success) {
        setResultMessage("✅ Form submitted successfully!");
        event.target.reset();
      } else {
        setResultMessage(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      setResultMessage("❌ Failed to send form. Please try again later.");
    }
  };

  return (
    <div>
    
      <div className="container-19">
        <h1>Contact Me</h1>
        <h2>LET'S TALK</h2>
        <form onSubmit={onSubmit}>
          <input type="hidden" name="botcheck" style={{ display: 'none' }} />
          <input type="text" name="name" placeholder="NAME" required />
          <input type="email" name="email" placeholder="EMAIL" required />
          <textarea name="message" placeholder="Description" required />
          <div className="but">
            <button type="submit">SEND</button>
          </div>
        </form>
        <p>{resultMessage}</p>
      </div>
    </div>
  );
}

