import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-purple-200 p-6'>
      <div className='text-center'>

        <p className="text-sm font-medium text-purple-900/70">
          © {new Date().getFullYear()} All rights reserved. Realtime Verification Portal
        </p>
      </div>
    </footer>
  )
}

export default Footer
