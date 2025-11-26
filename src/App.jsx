import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Collection from './components/Collection';
import Recycling from './components/Recycling';
import Request from './components/Request';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={ <Dashboard/>} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/recycling" element={<Recycling />} />
      <Route path="/request" element={<Request />} />

    </Routes>
           <Footer/>

    </>
  )
}

export default App
