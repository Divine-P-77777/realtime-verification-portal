import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className='flex sticky top-0 justify-between py-4 px-10 bg-purple-200 text-black z-50'>
        <Link to="/" aria-label="Go to Home Page" >
          <div className='flex justify-center items-center gap-3'>
            <div><img src="./logo.png" className="w-8 h-8" alt="logo" /></div>
            <div> <p>RealTime-Operations</p></div>
          </div>
        </Link>
        <nav>
          <ul className='md:flex hidden  justify-center gap-10'>

            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/" aria-label="Go to Dashboard">Dashboard</Link></li>
            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/about" aria-label="Go to About Page">About</Link></li>
            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/contact" aria-label="Go to Contact Page">Contact</Link></li>

          </ul>
        </nav>
        <button className="md:hidden" aria-label="Toggle mobile menu"
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ?
            <img className="w-6 h-6" src="./close.png" alt="close" />
            :
            <img className="w-6 h-6" src="./menu.png" alt="menu" />}


        </button>
        {isOpen && (
          <ul className='md:hidden flex flex-col justify-center gap-12 absolute top-full left-0 w-full h-screen bg-purple-200 text-black text-center'>

            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/" onClick={() => setIsOpen(false)} aria-label="Go to Dashboard">Dashboard</Link></li>

            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/about" onClick={() => setIsOpen(false)} aria-label="Go to About Page">About</Link></li>

            <li className='hover:text-purple-900 hover:scale-110 transition-all duration-300 cursor-pointer'><Link to="/contact" onClick={() => setIsOpen(false)} aria-label="Go to Contact Page">Contact</Link></li>
          </ul>
        )}
      </header>

    </>
  )
}

export default Navbar
