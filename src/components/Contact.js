import React, { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending…");
    setTimeout(() => setStatus("Thanks! We’ll get back to you soon."), 1000);
  };

  return (
    <section id="contact" className="section alt">
      <div className="container">
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit} className="form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" required></textarea>
           <input type="phone" placeholder="Phone(+91)" required />
            <input type="address" placeholder="Address" required /> <br></br>
            <center>
          <button type="submit" className="btn btn-primary">Submit</button>
          </center>
          <p className="form-status">{status}</p>
        </form>
      </div>
    </section>
  );
}
