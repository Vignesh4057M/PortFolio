import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Contact from './components//Contact/contact'
import Home from './components/Home/home'
import About from './components/About/about'
import Skills from './components/Skills/skills'
import Education from './components/Education/education'
import Projects from './components/Projects/projects'


const App = () => {
  return (
    <div>
     <Navbar/>
      <Home/>
      <About/>
      <Education/>
      <Projects/>
      <Skills/>
      <Contact/>
     
      
    </div>
  )
}

export default App
