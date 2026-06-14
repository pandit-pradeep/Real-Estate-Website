import React from 'react'
import Navbar from './Navbar'

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden ' style={{backgroundImage: "url('/header_img.png')"}} id='Header'>
     <Navbar/> 

     <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white '>
        <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20'>Explore homes that fit your dreams</h2>
        <div className='space-x-6 mt-16'>
         <a 
  href="#Projects" 
  className='border border-white px-4 py-2 text-xs sm:px-6 sm:py-2 sm:text-sm md:px-8 md:py-3 md:text-base rounded'
>
  Projects
</a>

<a 
  href="#Contact" 
  className='bg-blue-500 px-4 py-2 text-xs sm:px-6 sm:py-2 sm:text-sm md:px-8 md:py-3 md:text-base rounded'
>
  Contact Us
</a>

        </div>
     </div>
    </div>
  )
}

export default Header
