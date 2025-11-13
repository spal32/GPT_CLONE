import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/sidebar/sidebar'
import Navbar from './components/navbar/Navbar'
import Chatscreen from './components/chatscreen/Chatscreen'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="body flex justify-start h-screen w-screen text-white bg-black/80">
    <div className="leftside w-1/4 hidden sm:inline">
      <Sidebar/>
      </div> 
      <div className="rightside w-3/4 text-white">
      <Navbar/>
      <Chatscreen/>
      </div>
    </div>
    </>
  )
}

export default App
