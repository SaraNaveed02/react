
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Size from './size'
import Navbar from '../src/component/navbar.jsx'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navbar/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
