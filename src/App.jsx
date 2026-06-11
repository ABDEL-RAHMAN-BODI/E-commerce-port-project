import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Authentication from './Pages/Authentication';
import Checkout from './Pages/Checkout';
import Navbar from './Components/Navbar';

export default function App() {
  return <>
  <Navbar />
  <Routes>
   <Route path="/" element={<Home />} />
   <Route path="/auth" element={<Authentication />} />
   <Route path="/checkout" element={<Checkout />} />


  </Routes>
  
  
  </>
}
