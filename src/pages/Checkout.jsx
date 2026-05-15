import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, CreditCard, CheckCircle, Loader2, AlertCircle, ChevronRight, Copy } from 'lucide-react'

const paymentMethods = [
  {
    id: 'jazzcash',
    name: 'JazzCash',
    number: '0300-1234567',
    color: '#e11d48',
    icon: '📱',
    instructions: 'Send payment to the JazzCash number above and attach screenshot.',
  },
  {
    id: 'easypaisa',
    name: 'EasyPaisa',
    number: '0312-9876543',
    color: '#16a34a',
    icon: '💚',
    instructions: 'Transfer via EasyPaisa Mobile Account and take screenshot.',
  },
  {
    id: 'bank',
    name: 'Bank Transfer',
    number: 'HBL: 0234-5678901-1',
    color: '#2563eb',
    icon: '🏦',
    instructions: 'Transfer to HBL account. Include your Player ID in reference.',
  },
  {
    id: 'crypto',
    name: 'USDT (TRC20)',
    number: 'TXxxxxxxxxxxxxxx',
    color: '#0891b2',
    icon: '🪙',
    instructions: 'Send USDT on Tron network to the address above.',
  },
]

export default function Checkout() {
  const navigate = useNavigate()
  const [pkg, setPkg] = useState(null)
  const [step, setStep] = useState(1) // 1=details, 2=payment, 3=success
  const [form, setForm] = useState({ playerId: '', playerName: '', server: '' })
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('selectedPackage')
    if (saved) setPkg(JSON.parse(saved))
  }, [])

  const validate = () => {
    const e = {}
    if (!form.playerId.trim()) e.playerId = 'Player ID is required'
    else if (!/^\d{8,12}$/.test(form.playerId.trim())) e.playerId = 'Enter valid PUBG Player ID (8-12 digits)'
    if (!form.playerName.trim()) e.playerName = 'Player name is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) setStep(2)
  }

  const handleSubmit = () => {
    if (!selectedPayment) return
    setLoading(true)
    setTimeout(() => {
      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('orders') || '[]')
      const newOrder = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        pkg,
        player: form,
        payment: selectedPayment,
        status: 'pending',
      }
      orders.unshift(newOrder)
      localStorage.setItem('orders', JSON.stringify(orders))
      localStorage.removeItem('selectedPackage')
      setLoading(false)
      setStep(3)
    }, 2000)
  }

  const copyNumber = (num) => {
    navigator.clipboard.writeText(num.replace(/-/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (step === 3) {
    return (
      <div className="page-wrapper" style={{
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '20px',
        textAlign: 'center',
      }}>
        <div className="animate-bounce-in" style={{
          width: '100px', height: '100px',
          background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(0,212,255,0.2))',
          border: '2px solid #10b981',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <CheckCircle size={50} color="#10b981" />
        </div>

        <div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '28px',
            fontWeight: '700',
            color: '#10b981',
            letterSpacing: '2px',
            marginBottom: '8px',
          }}>
            ORDER PLACED!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
            Your order has been received.<br />
            Please complete payment and we'll deliver<br />
            your UC within <strong style={{ color: 'var(--neon-blue)' }}>15-30 minutes</strong>.
          </p>
        </div>

        <div className="glass-card" style={{
          width: '100%',
          padding: '16px',
          border: '1px solid rgba(245,158,11,0.3)',
        }}>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Package Summary</div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: '700', color: '#f59e0b' }}>
            {pkg?.uc?.toLocaleString()} UC
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-primary)', marginTop: '4px' }}>
            Rs {pkg?.price?.toLocaleString()} via {paymentMethods.find(p => p.id === selectedPayment)?.name}
          </div>
        </div>

        <a
          href="https://wa.me/923001234567?text=Hi! I just placed an order for PUBG UC."
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#25d366',
            color: 'white',
            padding: '14px 32px',
            borderRadius: '12px',
            fontWeight: '600',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          💬 Send Payment Proof on WhatsApp
        </a>

        <button
          onClick={() => { setStep(1); setForm({ playerId: '', playerName: '', server: '' }); setSelectedPayment(null); navigate('/shop') }}
          style={{
            background: 'none',
            border: '1px solid var(--border-glass)',
            borderRadius: '12px',
            color: 'var(--text-secondary)',
            padding: '12px 24px',
            fontSize: '14px',
            cursor: 'pointer',
            fontFamily: 'var(--font-main)',
            width: '100%',
          }}
        >
          Buy More UC
        </button>
      </div>
    )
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
          <span className="text-shimmer">CHECKOUT</span>
        </h1>

        {/* Progress Steps */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
          {[1, 2].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: '28px', height: '28px',
                borderRadius: '50%',
                background: step >= s ? 'linear-gradient(135deg, #00d4ff, #a855f7)' : 'rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: '700',
                color: step >= s ? 'white' : 'var(--text-muted)',
                flexShrink: 0,
                transition: 'all 0.3s',
              }}>
                {s}
              </div>
              <div style={{ fontSize: '11px', color: step >= s ? 'var(--neon-blue)' : 'var(--text-muted)', marginLeft: '6px', fontWeight: '600' }}>
                {s === 1 ? 'Player Info' : 'Payment'}
              </div>
              {i < 1 && (
                <div style={{
                  flex: 1,
                  height: '2px',
                  background: step > s ? 'linear-gradient(90deg, #00d4ff, #a855f7)' : 'rgba(255,255,255,0.1)',
                  marginLeft: '8px',
                  transition: 'all 0.3s',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Package Summary */}
      {pkg ? (
        <div className="glass-card" style={{
          padding: '14px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderColor: 'rgba(245,158,11,0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px', height: '44px',
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '12px', color: 'white',
            }}>UC</div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: '#f59e0b' }}>
                {pkg.uc?.toLocaleString()} UC
              </div>
              {pkg.bonus > 0 && (
                <div style={{ fontSize: '11px', color: '#10b981' }}>+{pkg.bonus} Bonus UC</div>
              )}
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)' }}>
            Rs {pkg.price?.toLocaleString()}
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: '14px 16px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No package selected. <span style={{ color: 'var(--neon-blue)', cursor: 'pointer' }} onClick={() => navigate('/shop')}>Go to Shop</span></p>
        </div>
      )}

      {/* Step 1: Player Details */}
      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            fontWeight: '600',
            color: 'var(--text-primary)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <User size={18} color="var(--neon-blue)" /> Player Information
          </h2>

          {/* Player ID */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>
              PUBG Player ID *
            </label>
            <input
              id="player-id"
              type="number"
              placeholder="Enter your PUBG Player ID"
              value={form.playerId}
              onChange={e => setForm(f => ({ ...f, playerId: e.target.value }))}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${errors.playerId ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: '12px',
                padding: '12px 14px',
                color: 'var(--text-primary)',
                fontSize: '15px',
                fontFamily: 'var(--font-main)',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.5)'}
              onBlur={e => e.target.style.borderColor = errors.playerId ? '#ef4444' : 'rgba(255,255,255,0.1)'}
            />
            {errors.playerId && (
              <div style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={11} /> {errors.playerId}
              </div>
            )}
          </div>

          {/* Player Name */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>
              In-Game Name *
            </label>
            <input
              id="player-name"
              type="text"
              placeholder="Your PUBG username"
              value={form.playerName}
              onChange={e => setForm(f => ({ ...f, playerName: e.target.value }))}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${errors.playerName ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: '12px',
                padding: '12px 14px',
                color: 'var(--text-primary)',
                fontSize: '15px',
                fontFamily: 'var(--font-main)',
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.5)'}
              onBlur={e => e.target.style.borderColor = errors.playerName ? '#ef4444' : 'rgba(255,255,255,0.1)'}
            />
            {errors.playerName && (
              <div style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={11} /> {errors.playerName}
              </div>
            )}
          </div>

          {/* Server */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>
              Server (Optional)
            </label>
            <select
              value={form.server}
              onChange={e => setForm(f => ({ ...f, server: e.target.value }))}
              style={{
                width: '100%',
                background: 'rgba(10,15,35,0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '12px 14px',
                color: form.server ? 'var(--text-primary)' : 'var(--text-muted)',
                fontSize: '15px',
                fontFamily: 'var(--font-main)',
                outline: 'none',
                appearance: 'none',
              }}
            >
              <option value="" style={{ background: '#080d1a' }}>Select your server</option>
              <option value="asia" style={{ background: '#080d1a' }}>Asia</option>
              <option value="europe" style={{ background: '#080d1a' }}>Europe</option>
              <option value="north-america" style={{ background: '#080d1a' }}>North America</option>
              <option value="south-america" style={{ background: '#080d1a' }}>South America</option>
              <option value="middle-east" style={{ background: '#080d1a' }}>Middle East</option>
            </select>
          </div>

          <button
            onClick={handleNext}
            className="btn-neon"
            style={{
              width: '100%',
              padding: '15px',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '4px',
            }}
          >
            Continue to Payment <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Step 2: Payment */}
      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            fontWeight: '600',
            color: 'var(--text-primary)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <CreditCard size={18} color="var(--neon-blue)" /> Select Payment Method
          </h2>

          {/* Player info summary */}
          <div className="glass-card" style={{ padding: '12px 14px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Sending UC to:</div>
            <div style={{ fontWeight: '600', fontSize: '15px', color: 'var(--text-primary)' }}>{form.playerName}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ID: {form.playerId}</div>
          </div>

          {/* Payment Methods */}
          {paymentMethods.map(method => {
            const isSelected = selectedPayment === method.id
            return (
              <div
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                style={{
                  background: isSelected ? `${method.color}15` : 'rgba(255,255,255,0.04)',
                  border: `${isSelected ? 2 : 1}px solid ${isSelected ? method.color : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: '14px',
                  padding: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: isSelected ? '10px' : 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '42px', height: '42px',
                      background: `${method.color}20`,
                      borderRadius: '10px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '20px',
                    }}>
                      {method.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '15px', color: 'var(--text-primary)' }}>{method.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{method.number}</div>
                    </div>
                  </div>
                  <div style={{
                    width: '20px', height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${isSelected ? method.color : 'var(--text-muted)'}`,
                    background: isSelected ? method.color : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                  }}>
                    {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />}
                  </div>
                </div>

                {isSelected && (
                  <div className="animate-fade-in" style={{
                    background: `${method.color}10`,
                    borderRadius: '10px',
                    padding: '10px 12px',
                    borderTop: `1px solid ${method.color}30`,
                  }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      {method.instructions}
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyNumber(method.number) }}
                      style={{
                        background: `${method.color}20`,
                        border: `1px solid ${method.color}40`,
                        borderRadius: '8px',
                        padding: '6px 12px',
                        color: method.color,
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px',
                        fontFamily: 'var(--font-main)',
                      }}
                    >
                      <Copy size={12} />
                      {copied ? 'Copied!' : 'Copy Number'}
                    </button>
                  </div>
                )}
              </div>
            )
          })}

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setStep(1)}
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: 'var(--text-secondary)',
                padding: '14px',
                fontSize: '14px',
                cursor: 'pointer',
                fontFamily: 'var(--font-main)',
              }}
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={!selectedPayment || loading}
              className="btn-neon"
              style={{
                flex: 2,
                padding: '14px',
                fontSize: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: !selectedPayment ? 0.5 : 1,
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={18} style={{ animation: 'spin-slow 1s linear infinite' }} />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Confirm Order
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
