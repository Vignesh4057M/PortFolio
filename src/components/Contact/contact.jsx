import React from 'react'
import './contact.css'

const contact = () => {
  return (
    <div className='contact'>
        <h2 className='contact-title'>Contact Me</h2>

        <p className='contact-text'>If any doubts plz contact me and clear the doubts</p>

        <div className='contact-info'>
            <p><strong>Email:</strong>vignesh7397000708@gmail.com</p>
            <p><strong>Phone:</strong>739700708</p>
            <p><strong>Location:</strong> Sellur , Madurai , Tamil Nadu , India</p>
        </div>

        <div className='contact-links'>
            <a href="https://github.com/Vignesh4057M">GitHub</a>
            <a href="https://www.linkedin.com/feed/">Linked In</a>
        </div>
      
    </div>
  )
}

export default contact