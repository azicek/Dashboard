import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header/header.jsx'
import AboutPage from './pages/aboutPage.jsx'
import HomePage from './pages/homePage.jsx'
import ProductPage from './pages/productPage.jsx'
import Home from './components/home/home.jsx'
import Custome from './pages/customePage.jsx'
import Phone from './pages/phonePage.jsx'
import Temper from './pages/temperPage.jsx'
import Help from './pages/helpPage.jsx'
export default function App() {


  return (

<>

<Routes>
     
  <Route path='/Custome' element={<Custome />} />
  <Route path="/" element={<Header />} />
  <Route path='//' element={<Home />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path='/home' element={<HomePage />} />
  <Route path='/temper' element={<Temper />} />
  <Route path='/phone' element={<Phone />} />
  <Route path='/product' element={<ProductPage />} />
  <Route path='/help' element={<Help />} /> 
</Routes>
</>
  )
}
