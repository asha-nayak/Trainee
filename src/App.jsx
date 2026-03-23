import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Landing from './pages/Landing'
import Signup from './pages/Signup'

import Navbar from './components/Navbar';
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import './App.css'
import { Routes, Route } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Navbar/>
          
<Routes>
  <Route path="/" element={<Landing />} />
<Route path="/home" element={<Home />} />
  <Route path="/menu" element={<Menu />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/signup" element={<Signup/>}/>
</Routes>
        
      </div>
    </>
  )
}

export default App
