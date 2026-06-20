import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar/navbar.jsx'
import Home from './components/home/home.jsx'
import Projects from './components/projects/projects.jsx' 
import Contact from './components/contact/contact.jsx'

function App() {
  return (
    <>
        <Navbar />
        <Home />
        <Projects />
        <Contact />
    </>
  )
}

export default App
