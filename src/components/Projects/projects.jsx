import React from 'react'
import './projects.css'
import img1 from '../../assets/Image/admin.png'
import img2 from '../../assets/Image/shop_status.png'
import img3 from '../../assets/Image/stocks_user.png'

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2 className="projects-title">My Projects</h2>

      <div className="project-row">

        {/* LEFT SIDE IMAGES */}
        <div className="project-images">
          <img src={img1} alt="ration app 1" />
          <img src={img2} alt="ration app 2" />
          <img src={img3} alt="ration app 3" />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="project-content">
          <h3>E-Ration Shop System</h3>

          <p>
            A web application that allows users to check ration stock availability
            and shop timings in a simple and user-friendly interface.
          </p>

          <h4>Key Features:</h4>
          <ul>
            <li>Display available stock (rice, wheat, sugar, kerosene)</li>
            <li>Show shop opening and closing timings</li>
            <li>Simple and responsive UI for users</li>
            <li>Admin can update stock details</li>
          </ul>

          <h4>Technologies Used:</h4>
          <p className="tech">
            MongoDB | Express.js | React.js | Node.js
          </p>

          <div className="project-links">
            <a href="https://github.com/Vignesh4057M/Ration-shop" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Projects