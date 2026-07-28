import React, { useEffect } from 'react'
import { tailspin } from 'ldrs'

const LoadingSpinner = () => {
  useEffect(() => {

    tailspin.register()
  }, [])

  return (

    <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-50 flex items-center justify-center">
      <l-tailspin
        size="40"
        stroke="5"
        speed="0.9"
        color="#6B21A8"
      ></l-tailspin>
    </div>
  )
}

export default LoadingSpinner
