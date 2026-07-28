import { useState } from 'react'


import './App.css'
import WorkflowEngine from './WorkflowEngine'
import Footer from './Footer'
import Navbar from './Navbar'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <WorkflowEngine />
      <Footer />



    </>
  )
}

export default App
