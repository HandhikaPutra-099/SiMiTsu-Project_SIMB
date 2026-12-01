import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import HomePage from './pages/HomePage'
import MapPage from './pages/MapPage'
import HistoryPage from './pages/HistoryPage'
import NotFoundPage from './pages/NotFoundPage'
import EarthquakePage from './pages/EarthquakePage'
import { SmoothScrollProvider } from './motion/SmoothScrollProvider'

// Scroll restoration fallback component
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#0a0e1a] text-[#e2e8f0] flex flex-col font-sans selection:bg-[#0ea5e9]/30 selection:text-white">
        <ScrollToTop />
        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/peta" element={<MapPage />} />
            <Route path="/riwayat" element={<HistoryPage />} />
            <Route path="/gempa" element={<EarthquakePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </SmoothScrollProvider>
  )
}

export default App
