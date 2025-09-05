import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './componets/Navbar'
import Home from './pages/Home'


const Mainsection = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
    

      </Routes>
    </div>
  )
}

export default Mainsection