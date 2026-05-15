import { UCLogo } from '../components/Layout'
import { Zap, Star, Shield, ChevronRight, Gamepad2, Trophy, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const stats = [
  { icon: Users, value: '10K+', label: 'Customers' },
  { icon: Trophy, value: '50K+', label: 'Orders' },
  { icon: Gamepad2, value: '24/7', label: 'Support' },
]

const features = [
  { icon: Zap, label: 'Instant Delivery', desc: 'UC delivered within minutes', color: '#f59e0b' },
  { icon: Shield, label: '100% Secure', desc: 'Safe & verified transactions', color: '#10b981' },
  { icon: Star, label: 'Best Prices', desc: 'Lowest rates guaranteed', color: '#a855f7' },
]

const popularPackages = [
  { uc: 60, price: 135, bonus: 0 },
  { uc: 300, price: 660, bonus: 25 },
  { uc: 600, price: 1300, bonus: 60 },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="page-wrapper" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(245,166,35,0.08), rgba(168,85,247,0.1))',
        border: '1px solid rgba(245,166,35,0.25)',
        borderRadius: '20px',
        padding: '28px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, rgba(245,166,35,0.15), transparent)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        <div className="animate-float" style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <UCLogo size={90} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '30px', fontWeight: '700',
          letterSpacing: '2px', lineHeight: 1.2, marginBottom: '8px',
        }}>
          <span className="text-shimmer">PUBG UC SHOP</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', lineHeight: 1.6 }}>
          Pakistan's #1 trusted UC store.<br />Buy PUBG Mobile UC at lowest prices!
        </p>

        <button
          onClick={() => navigate('/shop')}
          className="btn-neon"
          style={{
            padding: '13px 32px', fontSize: '16px',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #F5A623, #ef4444)',
          }}
        >
          View UC Packages
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="glass-card" style={{ flex: 1, padding: '14px 8px', textAlign: 'center' }}>
            <Icon size={20} color="#F5A623" style={{ margin: '0 auto 6px' }} />
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: '#F5A623' }}>{value}</div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '700', letterSpacing: '1px', marginBottom: '12px', color: 'var(--text-primary)' }}>
          WHY CHOOSE US
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {features.map(({ icon: Icon, label, desc, color }) => (
            <div key={label} className="glass-card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '44px', height: '44px',
                background: `${color}20`, border: `1px solid ${color}40`,
                borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon size={22} color={color} />
              </div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Preview */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '700', letterSpacing: '1px', color: 'var(--text-primary)' }}>
            POPULAR PACKS
          </h2>
          <button onClick={() => navigate('/shop')} style={{
            background: 'none', border: 'none', color: '#F5A623',
            fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px',
            fontFamily: 'var(--font-main)', fontWeight: '600',
          }}>
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {popularPackages.map(({ uc, price, bonus }) => (
            <div key={uc} className="glass-card" onClick={() => navigate('/shop')} style={{
              flex: 1, padding: '14px 8px', textAlign: 'center', cursor: 'pointer',
              transition: 'all 0.3s ease', borderColor: 'rgba(245,166,35,0.2)',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,166,35,0.6)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,166,35,0.2)'}
            >
              <UCLogo size={36} />
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: '#F5A623', marginTop: '6px' }}>{uc}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>UC</div>
              {bonus > 0 && (
                <div style={{ fontSize: '10px', color: '#10b981', background: 'rgba(16,185,129,0.1)', borderRadius: '6px', padding: '1px 6px', marginBottom: '4px', display: 'inline-block' }}>
                  +{bonus} Bonus
                </div>
              )}
              <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>Rs {price}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="glass-card" style={{ padding: '16px', textAlign: 'center', borderColor: 'rgba(16,185,129,0.2)' }}>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px', letterSpacing: '1px' }}>
          ACCEPTED PAYMENT METHODS
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['JazzCash', 'EasyPaisa', 'Bank Transfer', 'Crypto'].map(m => (
            <span key={m} style={{
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '8px', padding: '4px 12px', fontSize: '12px', color: '#10b981', fontWeight: '500',
            }}>{m}</span>
          ))}
        </div>
      </div>

    </div>
  )
}
