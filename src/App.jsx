import { useState } from 'react'

import './App.css'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Add_emp from './components/Add_emp'
import Home from './components/Home'
import View_emp from './components/View_emp'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
     {/* <Add_emp/> */}
 <Routes>
    <Route path="/h" element={<Home/>}/>
    <Route path="/a" element={<Add_emp/>}/>
    <Route path="/v" element={<View_emp/>}/>
 </Routes>
    </>
  )
}

export default App
