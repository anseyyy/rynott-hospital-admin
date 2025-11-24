import { useState } from 'react'
import { BrowserRouter , Routes , Route } from "react-router-dom";
import './App.css'
import Admin from './pages/Admin';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Admin/>}/>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
