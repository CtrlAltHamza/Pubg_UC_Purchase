import { NavLink, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, Search, Package } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/shop', icon: ShoppingBag, label: 'Shop' },
  { to: '/checker', icon: Search, label: 'ID Check' },
  { to: '/orders', icon: Package, label: 'Orders' },
]

// Official PUBG UC Coin SVG Logo
export function UCLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ucGold" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="40%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#C87000" />
        </radialGradient>
        <radialGradient id="ucShine" cx="35%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#FFFDE0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
        </radialGradient>
        <filter id="ucGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Outer ring */}
      <circle cx="50" cy="50" r="48" fill="#8B5E00" />
      {/* Main coin */}
      <circle cx="50" cy="50" r="44" fill="url(#ucGold)" />
      {/* Shine overlay */}
      <circle cx="50" cy="50" r="44" fill="url(#ucShine)" />
      {/* Inner ring groove */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#C87000" strokeWidth="2" strokeOpacity="0.6" />
      {/* UC Text */}
      <text
        x="50" y="57"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontWeight="900"
        fontSize="26"
        fill="#5C3800"
        letterSpacing="-1"
      >UC</text>
      {/* Top highlight */}
      <ellipse cx="38" cy="32" rx="12" ry="6" fill="white" fillOpacity="0.25" transform="rotate(-30, 38, 32)" />
    </svg>
  )
}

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
        padding: '10px 20px',
        background: 'rgba(4, 6, 16, 0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <UCLogo size={40} />
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              fontWeight: '700',
              letterSpacing: '1px',
              background: 'linear-gradient(135deg, #F5A623, #FFE566)',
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
        background: 'rgba(4, 6, 16, 0.97)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(245, 166, 35, 0.2)',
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
                color: isActive ? '#F5A623' : 'var(--text-muted)',
                borderTop: isActive ? '2px solid #F5A623' : '2px solid transparent',
                background: isActive ? 'rgba(245,166,35,0.07)' : 'transparent',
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
