import React from 'react'
import Login from "./pages/Login"
import Register from "./pages/Register"
import HotelBooking from './pages/HotelBooking'
import Header from './components/Header'
import Trips from './components/Trips'
import Destinations from './components/Destinations'
import Memories from './components/Memories'
import Dashboard from './pages/Dashboard'
import { Routes, Route } from 'react-router-dom'
import UnprotectedRoutes from './components/UnprotectedRoutes'
import ProtectedRoutes from './components/ProtectedRoutes'
import Contact from './pages/Contact'
import Itinerary from './pages/Itinerary'

const App = () => {

  return (
    <div >

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route element={<UnprotectedRoutes />} >
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/trips' element={<Trips/>}/>
          <Route path='/destinations' element={<Destinations/>}/>
          <Route path='/holidays' element={<Itinerary />}/>
        </Route>
        <Route element={<ProtectedRoutes />}>
          <Route path="/hotelBooking" element={<HotelBooking />} />
        </Route>
      </Routes>

    </div>
  )
}

export default App