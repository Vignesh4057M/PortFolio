import React from 'react'
import './education.css'

const Education = () => {
  return (
    <section id="education" className="education">
      <h2 className="education-title">Education</h2>

      <div className="education-container">

        <div className="education-card">
          <h3>B.E. Computer Science and Engineering</h3>
          <p className="college">Mangayarkarasi College of Engineering</p>
          <p className="duration">06/2021 – 05/2025 | Madurai, IN</p>
          <p className="score">CGPA: 8.0</p>
        </div>

        <div className="education-card">
          <h3>Higher Secondary Certificate (HSC)</h3>
          <p className="college">VHN School</p>
          <p className="duration">06/2020 – 04/2021 | Madurai, IN</p>
          <p className="score">Percentage: 85%</p>
        </div>

        <div className="education-card">
          <h3>Secondary School Leaving Certificate (SSLC)</h3>
          <p className="college">Sengundhar Metric School</p>
          <p className="duration">06/2018 – 04/2019 | Madurai, IN</p>
          <p className="score">Percentage: 86%</p>
        </div>

      </div>
    </section>
  )
}

export default Education
