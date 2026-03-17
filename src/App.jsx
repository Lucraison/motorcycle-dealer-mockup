import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AanbodPage from './pages/AanbodPage'
import MerkenPage from './pages/MerkenPage'
import RacingPage from './pages/RacingPage'
import VirtualTourPage from './pages/VirtualTourPage'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"            element={<HomePage />}       />
          <Route path="/aanbod"      element={<AanbodPage />}     />
          <Route path="/merken"      element={<MerkenPage />}     />
          <Route path="/racing"      element={<RacingPage />}     />
          <Route path="/virtual-tour" element={<VirtualTourPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
