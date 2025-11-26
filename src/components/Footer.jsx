import React from 'react'

const Footer = () => {
  return (
    // Outer Container: Fixed to the bottom, darker green background, padding, 
    // and full width.
    <footer className='bg-green-800 w-full p-6 mt-auto text-white shadow-inner'>
      
      {/* Content Container: Centered text with medium size and lighter green highlight. */}
      <div className='text-center'>
        <p className='text-base text-green-200 font-medium'>
          &copy; 2025 EcoWaste Management. All rights reserved. 
        </p>
        
        {/* Optional: Add a subtle separator and secondary link for professionalism */}
        <div className='mt-2 text-sm text-green-400'>
          <a href="/privacy" className='hover:underline mx-2'>Privacy Policy</a>
          <span className='text-green-500'>|</span>
          <a href="/terms" className='hover:underline mx-2'>Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer