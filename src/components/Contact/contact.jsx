import React, { useRef } from 'react'
import emailjs from 'emailjs-com'
import './contact.css'

const Contact = () => {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      'service_gxkx2ih',     // replace
      'template_q4nocrf',    // replace
      form.current,
      'XvN56-5aOlsECHtDj'      // replace
    )
    .then(() => {
      alert("Message sent successfully!")
    })
    .catch((error) => {
      alert("Failed to send message")
      console.log(error)
    })

    e.target.reset()
  }

  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-text">
        Have a project or question? Send me a message.
      </p>

      <div className="contact-container">

        {/* Contact Info */}
        <div className="contact-info">
          <p><strong>Email:</strong> vi2003gnesh@gmail.com</p>
          <p><strong>Phone:</strong> 7397000708</p>
          <p><strong>Location:</strong> Madurai, Tamil Nadu, India</p>

          <div className="contact-links">
            <a href="https://github.com/Vignesh4057M" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/vignesh-m-9b8878390/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* Contact Form (EmailJS Connected) */}
        <form ref={form} onSubmit={sendEmail} className="contact-form">

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>
    </section>
  )
}

export default Contact