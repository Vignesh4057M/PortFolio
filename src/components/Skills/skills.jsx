import React from 'react'
import './skills.css'

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-container">

        {/* Frontend */}
        <div className="skills-card">
          <h3>Frontend Development</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React.js</li>
          </ul>
        </div>

        {/* Backend */}
        <div className="skills-card">
          <h3>Backend Development</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
          </ul>
        </div>

        {/* Database */}
        <div className="skills-card">
          <h3>Database</h3>
          <ul>
            <li>MongoDB</li>
            <li>MySQL</li>
          </ul>
        </div>

        {/* Programming */}
        <div className="skills-card">
          <h3>Programming Languages</h3>
          <ul>
            <li>Python</li>
            <li>C</li>
          </ul>
        </div>

        {/* Tools & Design */}
        <div className="skills-card">
          <h3>Tools & Design</h3>
          <ul>
            <li>GitHub</li>
            <li>VS Code</li>
            <li>Adobe XD (UI/UX)</li>
          </ul>
        </div>

      </div>
    </section>
  )
}

export default Skills