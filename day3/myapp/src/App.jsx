import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Add from './components/Add'
import View from './components/View'

function App() {
 

  return (
    <>
      
        <h1>Welcome to Zetox!!</h1>
        <Navbar />
        <Routes>
          <Route path="/Add" element={<Add />} />
        <Route path="/View" element={<View />} />
        
        </Routes>
      
      
    </>
  )
}

export default App
