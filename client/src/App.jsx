import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import SignUp from './signup.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './login.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Login />} /> {/* fallback to login */}
      </Routes>


    </BrowserRouter>

  )
}

export default App
