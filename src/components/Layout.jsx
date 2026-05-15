import { NavLink, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, ShoppingCart, Package } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/shop', icon: ShoppingBag, label: 'Shop' },
  { to: '/checkout', icon: ShoppingCart, label: 'Checkout' },
  { to: '/orders', icon: Package, label: 'Orders' },
]

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div style={{
      minHeight: '100vh',
      maxWidth: '480px',
      margin: '0 auto',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #040610 0%, #080d1a 50%, #040610 100%)',
    }}>
      {/* Stars Background */}
      <div className="stars-bg" />

      {/* Top Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        padding: '12px 20px',
        background: 'rgba(4, 6, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', fontWeight: '800',
            fontFamily: 'var(--font-heading)',
            boxShadow: '0 0 20px rgba(0,212,255,0.4)',
          }}>
            UC
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: '700',
              letterSpacing: '1px',
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              CARDING SHOP
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '2px' }}>
              PUBG UC STORE
            </div>
          </div>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '20px',
          padding: '4px 10px',
          fontSize: '11px',
          color: '#10b981',
          fontWeight: '600',
        }}>
          <span style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%', animation: 'glow-pulse 2s infinite' }} />
          ONLINE
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, paddingBottom: '80px', position: 'relative', zIndex: 1 }}>
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '480px',
        background: 'rgba(4, 6, 16, 0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0, 212, 255, 0.15)',
        display: 'flex',
        zIndex: 50,
      }}>
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to
          return (
            <NavLink
              key={to}
              to={to}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 0',
                gap: '3px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                color: isActive ? 'var(--neon-blue)' : 'var(--text-muted)',
                borderTop: isActive ? '2px solid var(--neon-blue)' : '2px solid transparent',
                background: isActive ? 'rgba(0, 212, 255, 0.05)' : 'transparent',
              }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '600' : '400',
                letterSpacing: '0.5px',
              }}>
                {label}
              </span>
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
