import React, { useState } from 'react'
import './navbar.css'

const Navbar = () => {
  const [menuOpen , setMenuOpen ] = useState(false)

  return (
    <div className='navbar'>
      <h2 className='logo'>Vignesh</h2>

      <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>☰</div>

      {menuOpen && (
        <ul className='nav-links mobile'>
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      )}

      {!menuOpen && (
        <ul className="nav-links desktop">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          {/* <li>Projects</li> */}
          <li>Contact</li>          
        </ul>
      )}
      
    </div>
  )
}

export default Navbar
