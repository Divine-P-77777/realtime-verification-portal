import React from 'react'

const Footer = () => {
  return (
    <>

      <footer className='bg-gray-800 text-white p-6'>
        <div className='text-center'>
          <p>© {new Date().getFullYear()} All rights reserved. Realtime Verification Portal</p>
        </div>
      </footer>

    </>
  )
}

export default Footer
