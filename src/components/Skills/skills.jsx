import React from 'react'
import './skills.css'

const skills = () => {
  return (
    <div className='skills'>
        <h2 className='skills-title'>My Skills</h2>

        <div className='skills-container'>
            <div className='skills-card'>
                <h3>Frontend</h3>
                <p>HTML , CSS , JavaScript , React</p>
                <a href="https://vignesh4057m.github.io/REACTTASKS/">Frontend</a>
            </div>

            <div className='skills-card'>
                <h3>Backend</h3>
                <p>Node.js , Express.js</p>
            </div>

            <div className='skills-card'>
                <h3>Database</h3>
                <p>MongoDB</p>
            </div>

            <div className='skills-card'>
                <h3>Tools</h3>
                <p>GitHub , VS Code</p>
            </div>
        </div>
      
    </div>
  )
}

export default skills
