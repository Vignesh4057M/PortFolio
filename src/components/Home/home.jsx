import React from 'react'
import image from '../../assets/Image/Profile.jpeg'
import resume from '../../assets/PDF/Resume.pdf'
import './home.css'
const home = () => {
  return (
    <section className='home'>
    <div className='home-container'>
      <div className='image'>
        <img src={image} alt="vignesh profile" />
      </div>

      <div className='home-content'>
        <h3>Hello, I'm</h3>
          <h1>Vignesh M</h1>
          <h2>Frontend / MERN Stack Developer</h2>

          <p>
            I am a passionate web developer who loves building clean and
            user-friendly web applications using React, Node.js, and MongoDB.
          </p>

          <div className='home-button'>
            <a href={resume} className='viewbtn'> View Resume</a>
            <a href={resume}  className='downloadbtn'>Download Resume</a>
          </div>
      </div>
      
    </div>
    </section>
  )
}

export default home
