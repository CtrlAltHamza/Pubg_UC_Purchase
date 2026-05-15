import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Zap, Shield, Star, ChevronRight, Gamepad2, Trophy, Users } from 'lucide-react'

const features = [
  { icon: Zap, label: 'Instant Delivery', desc: 'UC delivered within minutes', color: '#f59e0b' },
  { icon: Shield, label: '100% Secure', desc: 'Safe & verified transactions', color: '#10b981' },
  { icon: Star, label: 'Best Prices', desc: 'Lowest rates guaranteed', color: '#a855f7' },
]

const stats = [
  { icon: Users, value: '10K+', label: 'Happy Customers' },
  { icon: Trophy, value: '50K+', label: 'Orders Delivered' },
  { icon: Gamepad2, value: '24/7', label: 'Support' },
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

      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))',
        border: '1px solid rgba(0,212,255,0.2)',
        borderRadius: '20px',
        padding: '28px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow orb */}
        <div style={{
          position: 'absolute',
          top: '-40px', left: '50%', transform: 'translateX(-50%)',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, rgba(0,212,255,0.2), transparent)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />

        {/* UC Coin Icon */}
        <div className="animate-float" style={{
          width: '90px', height: '90px',
          background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px',
          fontSize: '36px',
          boxShadow: '0 0 30px rgba(245,158,11,0.5)',
          fontFamily: 'var(--font-heading)',
          fontWeight: '800',
          color: 'white',
          letterSpacing: '-1px',
        }}>
          UC
        </div>

        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '32px',
          fontWeight: '700',
          letterSpacing: '2px',
          lineHeight: 1.2,
          marginBottom: '8px',
        }}>
          <span className="text-shimmer">PUBG UC SHOP</span>
        </h1>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '14px',
          marginBottom: '20px',
          lineHeight: 1.5,
        }}>
          Pakistan's #1 trusted UC store.<br />Buy PUBG Mobile UC at lowest prices!
        </p>

        <button
          onClick={() => navigate('/shop')}
          className="btn-neon"
          style={{
            padding: '14px 32px',
            fontSize: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <ShoppingBag size={18} />
          Buy UC Now
        </button>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="glass-card" style={{
            flex: 1,
            padding: '14px 8px',
            textAlign: 'center',
          }}>
            <Icon size={20} color="var(--neon-blue)" style={{ margin: '0 auto 6px' }} />
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '20px',
              fontWeight: '700',
              color: 'var(--neon-blue)',
            }}>{value}</div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '18px',
          fontWeight: '700',
          letterSpacing: '1px',
          marginBottom: '12px',
          color: 'var(--text-primary)',
        }}>
          WHY CHOOSE US
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {features.map(({ icon: Icon, label, desc, color }) => (
            <div key={label} className="glass-card" style={{
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}>
              <div style={{
                width: '44px', height: '44px',
                background: `${color}20`,
                border: `1px solid ${color}40`,
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={22} color={color} />
              </div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)', marginBottom: '2px' }}>
                  {label}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Packages Preview */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            fontWeight: '700',
            letterSpacing: '1px',
            color: 'var(--text-primary)',
          }}>
            POPULAR PACKS
          </h2>
          <button
            onClick={() => navigate('/shop')}
            style={{
              background: 'none', border: 'none',
              color: 'var(--neon-blue)', fontSize: '13px',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px',
              fontFamily: 'var(--font-main)', fontWeight: '600',
            }}
          >
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {popularPackages.map(({ uc, price, bonus }) => (
            <div
              key={uc}
              className="glass-card"
              onClick={() => navigate('/shop')}
              style={{
                flex: 1,
                padding: '14px 8px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                borderColor: 'rgba(245,158,11,0.2)',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.6)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.2)'}
            >
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '22px',
                fontWeight: '700',
                color: '#f59e0b',
              }}>{uc}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>UC</div>
              {bonus > 0 && (
                <div style={{
                  fontSize: '10px',
                  color: '#10b981',
                  background: 'rgba(16,185,129,0.1)',
                  borderRadius: '6px',
                  padding: '1px 6px',
                  marginBottom: '6px',
                  display: 'inline-block',
                }}>
                  +{bonus} Bonus
                </div>
              )}
              <div style={{
                fontSize: '13px',
                fontWeight: '700',
                color: 'var(--text-primary)',
              }}>
                Rs {price}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods Banner */}
      <div className="glass-card" style={{
        padding: '16px',
        textAlign: 'center',
        borderColor: 'rgba(16,185,129,0.2)',
      }}>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px', letterSpacing: '1px' }}>
          ACCEPTED PAYMENT METHODS
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {['JazzCash', 'EasyPaisa', 'Bank Transfer', 'Crypto'].map(method => (
            <span key={method} style={{
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '8px',
              padding: '4px 12px',
              fontSize: '12px',
              color: '#10b981',
              fontWeight: '500',
            }}>
              {method}
            </span>
          ))}
        </div>
      </div>

      {/* Contact/WhatsApp */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(37,211,102,0.1), rgba(37,211,102,0.05))',
        border: '1px solid rgba(37,211,102,0.3)',
        borderRadius: '16px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontWeight: '600', fontSize: '14px', color: '#25d366', marginBottom: '4px' }}>
            💬 Need Help?
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Chat with us on WhatsApp
          </div>
        </div>
        <a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#25d366',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          Chat Now
        </a>
      </div>

    </div>
  )
}
