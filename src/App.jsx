import { useState } from 'react'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './components/navbar/navbar.jsx'
import Home from './components/home/home.jsx'
import Projects from './components/projects/projects.jsx' 
import Contact from './components/contact/contact.jsx'
import ProjectPage from './components/projects/projectPages/projectPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
          <Route path='/' element={<><Home /><Projects /><Contact /></>}/>
          <Route path='/projects/:id' element={<ProjectPage />}/>
      </Routes>
    </BrowserRouter>
  )
}
