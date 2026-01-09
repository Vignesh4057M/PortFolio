import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Contact from './components//Contact/contact'
import Home from './components/Home/home'
import About from './components/About/about'
import Skills from './components/Skills/skills'


const App = () => {
  return (
    <div>
     <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Contact/>
     
      
    </div>
  )
}

export default App
