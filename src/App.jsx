import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import Home from './pages/Home'
import Layout from './components/Layout'
import Header from './components/Header'



function App() {
  const [count, setCount] = useState(0)

  return (    
  <>
  
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
    
     </>

     
  )
}

export default App
