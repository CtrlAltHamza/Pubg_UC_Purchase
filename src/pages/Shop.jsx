import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingCart, Star, Zap, ChevronDown, ChevronUp } from 'lucide-react'

const ucPackages = [
  { id: 1, uc: 60,   bonus: 0,   price: 135,  popular: false, tag: null },
  { id: 2, uc: 150,  bonus: 0,   price: 330,  popular: false, tag: null },
  { id: 3, uc: 300,  bonus: 25,  price: 660,  popular: true,  tag: 'POPULAR' },
  { id: 4, uc: 600,  bonus: 60,  price: 1300, popular: false, tag: 'BEST VALUE' },
  { id: 5, uc: 1500, bonus: 300, price: 3200, popular: false, tag: null },
  { id: 6, uc: 3000, bonus: 850, price: 6300, popular: false, tag: 'VIP' },
  { id: 7, uc: 6000, bonus: 2100,price: 12500,popular: false, tag: 'WHALE' },
  { id: 8, uc: 325,  bonus: 0,   price: 710,  popular: false, tag: 'ROYAL PASS' },
]

const tagColors = {
  'POPULAR':    { bg: 'rgba(0,212,255,0.2)',   border: 'rgba(0,212,255,0.5)',   text: '#00d4ff' },
  'BEST VALUE': { bg: 'rgba(16,185,129,0.2)',  border: 'rgba(16,185,129,0.5)',  text: '#10b981' },
  'VIP':        { bg: 'rgba(168,85,247,0.2)',  border: 'rgba(168,85,247,0.5)',  text: '#a855f7' },
  'WHALE':      { bg: 'rgba(245,158,11,0.2)',  border: 'rgba(245,158,11,0.5)',  text: '#f59e0b' },
  'ROYAL PASS': { bg: 'rgba(239,68,68,0.2)',   border: 'rgba(239,68,68,0.5)',   text: '#ef4444' },
}

export default function Shop() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? ucPackages : ucPackages.filter(p => p.popular || p.tag)

  const handleBuyNow = (pkg) => {
    localStorage.setItem('selectedPackage', JSON.stringify(pkg))
    navigate('/checkout')
  }

  return (
    <div className="page-wrapper" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '28px',
          fontWeight: '700',
          letterSpacing: '2px',
          marginBottom: '4px',
        }}>
          <span className="text-shimmer">UC PACKAGES</span>
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Select your preferred UC bundle below
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '12px',
        padding: '4px',
      }}>
        {['all', 'featured'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              flex: 1,
              padding: '8px',
              border: 'none',
              borderRadius: '8px',
              fontFamily: 'var(--font-main)',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: filter === f ? 'linear-gradient(135deg, #00d4ff, #a855f7)' : 'transparent',
              color: filter === f ? 'white' : 'var(--text-secondary)',
            }}
          >
            {f === 'all' ? 'All Packages' : '⭐ Featured'}
          </button>
        ))}
      </div>

      {/* Packages Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
      }}>
        {filtered.map((pkg) => {
          const isSelected = selected?.id === pkg.id
          const tagStyle = pkg.tag ? tagColors[pkg.tag] : null

          return (
            <div
              key={pkg.id}
              onClick={() => setSelected(isSelected ? null : pkg)}
              style={{
                background: isSelected
                  ? 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))'
                  : 'rgba(255,255,255,0.04)',
                border: isSelected
                  ? '2px solid rgba(0,212,255,0.6)'
                  : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '16px 12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'center',
              }}
            >
              {/* Tag badge */}
              {pkg.tag && (
                <div style={{
                  position: 'absolute',
                  top: '8px', right: '8px',
                  background: tagStyle.bg,
                  border: `1px solid ${tagStyle.border}`,
                  borderRadius: '6px',
                  padding: '2px 6px',
                  fontSize: '9px',
                  fontWeight: '700',
                  color: tagStyle.text,
                  letterSpacing: '0.5px',
                }}>
                  {pkg.tag}
                </div>
              )}

              {/* Selected checkmark */}
              {isSelected && (
                <div style={{
                  position: 'absolute',
                  top: '8px', left: '8px',
                  width: '20px', height: '20px',
                  background: 'var(--neon-blue)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px',
                }}>
                  ✓
                </div>
              )}

              {/* UC Coin */}
              <div style={{
                width: '52px', height: '52px',
                background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 10px',
                fontFamily: 'var(--font-heading)',
                fontWeight: '800',
                fontSize: '13px',
                color: 'white',
                boxShadow: isSelected ? '0 0 20px rgba(245,158,11,0.6)' : '0 0 10px rgba(245,158,11,0.2)',
                transition: 'all 0.3s ease',
              }}>
                UC
              </div>

              {/* UC amount */}
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '26px',
                fontWeight: '700',
                color: '#f59e0b',
                lineHeight: 1,
              }}>
                {pkg.uc.toLocaleString()}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '6px' }}>UC</div>

              {/* Bonus */}
              {pkg.bonus > 0 && (
                <div style={{
                  fontSize: '11px',
                  color: '#10b981',
                  background: 'rgba(16,185,129,0.1)',
                  borderRadius: '6px',
                  padding: '2px 8px',
                  display: 'inline-block',
                  marginBottom: '8px',
                }}>
                  <Zap size={9} style={{ display: 'inline', marginRight: '2px' }} />
                  +{pkg.bonus} Bonus
                </div>
              )}

              {/* Price */}
              <div style={{
                fontSize: '18px',
                fontWeight: '700',
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)',
              }}>
                Rs {pkg.price.toLocaleString()}
              </div>

              {/* Popular star */}
              {pkg.popular && (
                <div style={{ marginTop: '4px' }}>
                  <Star size={12} color="#f59e0b" fill="#f59e0b" />
                  <Star size={12} color="#f59e0b" fill="#f59e0b" />
                  <Star size={12} color="#f59e0b" fill="#f59e0b" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Buy Button (sticky when selected) */}
      {selected && (
        <div
          className="animate-slide-up"
          style={{
            position: 'sticky',
            bottom: '16px',
            zIndex: 10,
          }}
        >
          <div className="glass-card" style={{
            padding: '16px',
            border: '1px solid rgba(0,212,255,0.3)',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
            }}>
              <div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Selected Package</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: '#f59e0b' }}>
                  {selected.uc.toLocaleString()} UC
                  {selected.bonus > 0 && (
                    <span style={{ fontSize: '13px', color: '#10b981', marginLeft: '8px' }}>
                      +{selected.bonus} Bonus
                    </span>
                  )}
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)' }}>
                Rs {selected.price.toLocaleString()}
              </div>
            </div>
            <button
              onClick={() => handleBuyNow(selected)}
              className="btn-neon"
              style={{
                width: '100%',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <ShoppingCart size={18} />
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
