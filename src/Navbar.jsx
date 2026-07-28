import React from 'react'
import { useState } from 'react'
const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className='flex relative justify-between py-4 px-10 bg-purple-200 text-black'>
        <div className='flex justify-center items-center gap-3'>
          <div><img src="" alt="logo" /></div>
          <div> <p>RealTime-Operations</p></div>
        </div>
        <nav>
          <ul className='md:flex hidden  justify-center gap-10'>

            <li><a href="/">Home</a></li>
            <li><a href="/">Dashboard</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>

          </ul>
        </nav>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ?
            <img className="w-6 h-6" src="./close.png" alt="close" />
            :
            <img className="w-6 h-6" src="./menu.png" alt="menu" />}


        </button>
        {isOpen && (
          <ul className='md:hidden flex flex-col gap-10 absolute top-full left-0 w-full h-screen bg-purple-200 text-black text-center'>
            <li><a href="/">Home</a></li>
            <li><a href="/">Dashboard</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        )}
      </header>

    </>
  )
}

export default Navbar
