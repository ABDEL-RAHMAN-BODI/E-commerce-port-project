import React from 'react'
import { Link } from 'react-router-dom';

export default function Navbar() {
  return <>
  
  <nav className="fixed top-0 left-0 w-full z-10">
  <div className="mx-auto flex items-center w-screen justify-between py-4 shadow bg-black text-white border-1">
    
    <Link to="/" className="text-xl ml-4">Tech Hub</Link>
    <div className="space-x-4 mx-auto">
    
      <Link to="/" className="nav-link hover:text-gray-300">Home</Link>
      <Link to="/checkout" className="nav-link hover:text-gray-300 mr-4">Cart</Link>
    
  </div>
  <div className="">
    <Link to="/auth" className="nav-link hover:text-gray-300 btn border-2 p-1 bg-green-500 text-white shadow-2xl rounded">Login</Link>
    <Link to="/auth" className="nav-link hover:text-gray-300 ml-4 mr-4 btn border-2 p-1 bg-blue-500 text-white shadow-2xl rounded">Sign up</Link>
  </div>
  
  </div>
  

  </nav>
  
  
  
  </> 
}
