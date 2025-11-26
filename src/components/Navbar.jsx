import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      {/* Outer Container: Dark Green Background, Shadow, Padding, and Flex for layout */}
      <div className='bg-green-700 text-white shadow-lg p-4 flex justify-between items-center'>
        
        {/* Title/Branding Section: Flex column for alignment */}
        <div className='flex flex-col'>
          {/* Main Title: Large, Bold, Lighter Green Text */}
          <h1 className='text-3xl font-bold text-green-200'>
            EcoWaste Management
          </h1>
          {/* Subtitle: Small, Light Gray Text */}
          <p className='text-sm text-green-300 italic'>
            Making our planet cleaner, together
          </p>
        </div>
        
        {/* Navigation Links Section: Flex row with space between items */}
        <div className='flex space-x-6'>
          {/* Navigation Links: 
            - text-white for initial color
            - hover:text-green-300 for a lighter highlight on hover
            - font-medium for emphasis
            - transition duration for smooth hover effect
          */}
          <Link 
            to="/" 
            className='text-white hover:text-green-300 font-medium transition duration-150'
          >
            Dashboard
          </Link>
          <Link 
            to="/collection" 
            className='text-white hover:text-green-300 font-medium transition duration-150'
          >
            Collection
          </Link>
          <Link 
            to="/recycling" 
            className='text-white hover:text-green-300 font-medium transition duration-150'
          >
            Recycling
          </Link>
          <Link 
            to="/request" 
            className='text-white hover:text-green-300 font-medium transition duration-150'
          >
            Request
          </Link>
        </div>
      </div>
    </>
  )
}

export default Navbar