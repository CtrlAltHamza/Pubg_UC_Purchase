import { UCLogo } from '../components/Layout'
import { Zap, Star } from 'lucide-react'

const tagColors = {
  'POPULAR':    { bg: 'rgba(0,212,255,0.2)',   border: 'rgba(0,212,255,0.5)',   text: '#00d4ff' },
  'BEST VALUE': { bg: 'rgba(16,185,129,0.2)',  border: 'rgba(16,185,129,0.5)',  text: '#10b981' },
  'VIP':        { bg: 'rgba(168,85,247,0.2)',  border: 'rgba(168,85,247,0.5)',  text: '#a855f7' },
  'WHALE':      { bg: 'rgba(245,158,11,0.2)',  border: 'rgba(245,158,11,0.5)',  text: '#f59e0b' },
  'ROYAL PASS': { bg: 'rgba(239,68,68,0.2)',   border: 'rgba(239,68,68,0.5)',   text: '#ef4444' },
}

const ucPackages = [
  { id: 1, uc: 60,   bonus: 0,    price: 135,   tag: null,         popular: false },
  { id: 2, uc: 150,  bonus: 0,    price: 330,   tag: null,         popular: false },
  { id: 3, uc: 300,  bonus: 25,   price: 660,   tag: 'POPULAR',   popular: true  },
  { id: 4, uc: 600,  bonus: 60,   price: 1300,  tag: 'BEST VALUE', popular: false },
  { id: 5, uc: 1500, bonus: 300,  price: 3200,  tag: null,         popular: false },
  { id: 6, uc: 3000, bonus: 850,  price: 6300,  tag: 'VIP',        popular: false },
  { id: 7, uc: 6000, bonus: 2100, price: 12500, tag: 'WHALE',      popular: false },
  { id: 8, uc: 325,  bonus: 0,    price: 710,   tag: 'ROYAL PASS', popular: false },
]

export default function Shop() {
  return (
    <div className="page-wrapper" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <UCLogo size={44} />
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', fontWeight: '700', letterSpacing: '2px' }}>
            <span className="text-shimmer">UC PACKAGES</span>
          </h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>All prices in Pakistani Rupees (PKR)</p>
        </div>
      </div>

      {/* Info banner */}
      <div style={{
        background: 'rgba(245,166,35,0.08)',
        border: '1px solid rgba(245,166,35,0.25)',
        borderRadius: '12px',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <span style={{ fontSize: '18px' }}>💡</span>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Prices shown are per package. Bonus UC is added free. Contact us to place your order.
        </p>
      </div>

      {/* Grid of packages */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {ucPackages.map((pkg) => {
          const tagStyle = pkg.tag ? tagColors[pkg.tag] : null

          return (
            <div
              key={pkg.id}
              className="glass-card"
              style={{
                padding: '16px 12px',
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'default',
                borderColor: pkg.popular ? 'rgba(0,212,255,0.35)' : 'rgba(255,255,255,0.08)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(245,166,35,0.5)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(245,166,35,0.15)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = pkg.popular ? 'rgba(0,212,255,0.35)' : 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              {/* Tag badge */}
              {pkg.tag && (
                <div style={{
                  position: 'absolute', top: '7px', right: '7px',
                  background: tagStyle.bg, border: `1px solid ${tagStyle.border}`,
                  borderRadius: '5px', padding: '1px 5px',
                  fontSize: '8px', fontWeight: '700', color: tagStyle.text, letterSpacing: '0.5px',
                }}>
                  {pkg.tag}
                </div>
              )}

              {/* UC Coin */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                <UCLogo size={52} />
              </div>

              {/* UC Amount */}
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', fontWeight: '700', color: '#F5A623', lineHeight: 1 }}>
                {pkg.uc.toLocaleString()}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '1px' }}>UC</div>

              {/* Bonus */}
              {pkg.bonus > 0 && (
                <div style={{
                  fontSize: '10px', color: '#10b981',
                  background: 'rgba(16,185,129,0.1)', borderRadius: '6px',
                  padding: '2px 8px', display: 'inline-flex', alignItems: 'center', gap: '3px',
                  marginBottom: '8px',
                }}>
                  <Zap size={9} /> +{pkg.bonus} Bonus UC
                </div>
              )}

              {/* Divider */}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '8px 0' }} />

              {/* Price */}
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)' }}>
                Rs {pkg.price.toLocaleString()}
              </div>

              {/* Popular stars */}
              {pkg.popular && (
                <div style={{ marginTop: '4px', display: 'flex', justifyContent: 'center', gap: '2px' }}>
                  {[1,2,3].map(i => <Star key={i} size={10} color="#F5A623" fill="#F5A623" />)}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer note */}
      <div style={{
        textAlign: 'center', fontSize: '11px', color: 'var(--text-muted)',
        padding: '8px', lineHeight: 1.5,
      }}>
        ✅ All packages are delivered to your account directly.<br />
        Prices are subject to change without notice.
      </div>

    </div>
  )
}
