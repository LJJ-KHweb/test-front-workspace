import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from '../components/layout/header/Header'
import Footer from '../components/layout/footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Signup from './signup/Signup'

function App() {

  return (
    <>
    <Header />
    <Routes>
      <Route path='/signup' element={<Signup />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
