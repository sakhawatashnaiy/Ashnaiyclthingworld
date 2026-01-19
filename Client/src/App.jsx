import { useLocation } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AppRoutes from './routes/AppRoutes.js'

export default function App() {
  const location = useLocation()
  const isAdminArea = location.pathname.startsWith('/admin') || location.pathname.startsWith('/addmin')

  return (
    <div className="min-h-screen mobile-theme">
      {isAdminArea ? null : <Navbar />}

      {isAdminArea ? (
        <main className="min-h-screen">
          <AppRoutes />
        </main>
      ) : (
        <div className="app-content">
          <main className="container-app py-6 sm:py-10">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      )}
    </div>
  )
}
