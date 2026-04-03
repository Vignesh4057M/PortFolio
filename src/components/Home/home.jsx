import React from 'react'
import image from '../../assets/Image/Profile.jpeg'
import './home.css'

const Home = () => {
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
            user-friendly web applications using React, Express.js, Node.js, and MongoDB.
          </p>

          {/* 🔥 Buttons */}
          <div className="home-button">
            <a href="#contact" className="contactbtn">Contact Me</a>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Home