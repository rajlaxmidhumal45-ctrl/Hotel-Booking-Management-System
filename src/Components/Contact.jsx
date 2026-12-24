function Contact() {
  return (
    <section className="page-section">
      <h3 className="subtitle">Contact Us</h3>

      <h1>Get In Touch With Us</h1>

      <div className="contact-container">
        <div className="contact-card">
          <h2>📍 Address</h2>
          <p>Pune, Maharashtra, India</p>
        </div>

        <div className="contact-card">
          <h2>📞 Phone</h2>
          <p>9876543210</p>
        </div>

        <div className="contact-card">
          <h2>✉️ Email</h2>
          <p>royalrestaurant@gmail.com</p>
        </div>

        <div className="contact-card">
          <h2>⏰ Opening Hours</h2>
          <p>10 AM - 11 PM</p>
        </div>
      </div>

      <div className="contact-form">
        <h2>Send Us A Message</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for contacting us!");
            e.target.reset();
          }}
        >
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <textarea placeholder="Your Message" rows="5" required />

          <button className="main-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
