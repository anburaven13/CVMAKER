import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { CareerChatbot } from '../ui/CareerChatbot'

export function AppLayout({ showNav = true, fullWidth = false }) {
  return (
    <div className="min-h-screen">
      {showNav && <Navbar />}
      <main className={showNav ? 'pt-16' : ''}>
        <div className={fullWidth ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
          <Outlet />
        </div>
      </main>
      <CareerChatbot />
    </div>
  )
}
