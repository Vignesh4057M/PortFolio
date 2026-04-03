import React from 'react'
import resume from '../../assets/PDF/Vignesh_Mern_Stack_developer.pdf'
import './about.css'

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="about-title">About Me</h2>

      <div className="about-content">
        <p>
          I’m Vignesh M, a Computer Science Engineering graduate with a strong
          interest in full-stack web development using the MERN stack.
        </p>

        <p>
          I have hands-on experience in building web applications using MongoDB,
          Express.js, React.js, and Node.js, along with a solid foundation in
          HTML, CSS, and JavaScript.
        </p>

        <p>
          I have developed projects like an E-Ration Shop system for managing
          stock and shop details, and a Gesture Recognition application using
          Python, OpenCV, and TensorFlow to enable communication through sign
          language.
        </p>

        <p>
          I also have experience in UI/UX design using Adobe XD and have completed
          internships in UI/UX design and MERN stack development, where I gained
          practical exposure to real-world development workflows.
        </p>

        <p>
          I focus on building simple, efficient, and user-friendly applications
          while continuously improving my development and problem-solving skills.
        </p>
      </div>
      <div className='home-button'>
            <a href={resume} className='viewbtn'> View Resume</a>
            <a href={resume}  className='downloadbtn'>Download Resume</a>
          </div>
    </section>
  )
}

export default About