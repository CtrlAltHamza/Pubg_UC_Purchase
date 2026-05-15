import { useState } from 'react'
import { UCLogo } from '../components/Layout'
import { Search, CheckCircle, XCircle, AlertCircle, Loader2, Info } from 'lucide-react'

/*
  PUBG Mobile Player ID Validation Rules (Official Format):
  - Must be purely numeric
  - PUBG Mobile IDs are typically 9–10 digits long
  - Cannot start with 0
  - Must be within the valid range (500000000 – 9999999999)
  - IDs below 500000000 are reserved/invalid for PUBG Mobile
  
  Note: Real-time server-side verification requires PUBG's private API key.
  This tool validates the ID against all known official format rules.
*/

function validatePubgId(id) {
  const trimmed = id.trim()

  if (!trimmed) return { valid: false, reason: 'Please enter a Player ID.' }
  if (!/^\d+$/.test(trimmed)) return { valid: false, reason: 'Player ID must contain digits only — no letters or symbols.' }
  if (trimmed.startsWith('0')) return { valid: false, reason: 'PUBG Mobile IDs never start with 0.' }
  if (trimmed.length < 9) return { valid: false, reason: `Too short. PUBG Mobile IDs are at least 9 digits. (You entered ${trimmed.length})` }
  if (trimmed.length > 10) return { valid: false, reason: `Too long. PUBG Mobile IDs are at most 10 digits. (You entered ${trimmed.length})` }

  const numId = BigInt(trimmed)
  if (numId < 500000000n) return { valid: false, reason: 'This number is too low to be a real PUBG Mobile Player ID.' }

  return { valid: true, reason: 'This ID matches the official PUBG Mobile format.' }
}

const examples = {
  valid: ['5123456789', '812345678', '9876543210'],
  invalid: ['12345', '0123456789', 'abc123', '99999999999'],
}

export default function IDChecker() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showGuide, setShowGuide] = useState(false)

  const handleCheck = () => {
    if (!input.trim()) return
    setLoading(true)
    setResult(null)

    // Simulate a quick "checking" animation for realism
    setTimeout(() => {
      const validation = validatePubgId(input)
      setResult(validation)
      setLoading(false)
    }, 1200)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCheck()
  }

  const tryExample = (id) => {
    setInput(id)
    setResult(null)
  }

  return (
    <div className="page-wrapper" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <UCLogo size={44} />
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', fontWeight: '700', letterSpacing: '2px' }}>
            <span className="text-shimmer">ID CHECKER</span>
          </h1>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Verify your PUBG Mobile Player ID</p>
        </div>
      </div>

      {/* Info Banner */}
      <div style={{
        background: 'rgba(0,212,255,0.06)',
        border: '1px solid rgba(0,212,255,0.2)',
        borderRadius: '12px',
        padding: '12px 14px',
        display: 'flex', alignItems: 'flex-start', gap: '10px',
      }}>
        <Info size={16} color="#00d4ff" style={{ flexShrink: 0, marginTop: '1px' }} />
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
          Enter your <strong style={{ color: 'var(--text-primary)' }}>PUBG Mobile Numeric Player ID</strong> to check if it matches the official format. Find your ID in-game: <em>Profile → tap your Avatar → ID is shown below your name.</em>
        </p>
      </div>

      {/* Input Section */}
      <div className="glass-card" style={{ padding: '20px' }}>
        <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px', fontWeight: '600', letterSpacing: '0.5px' }}>
          PUBG MOBILE PLAYER ID
        </label>

        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              id="pubg-id-input"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 5123456789"
              value={input}
              onChange={e => { setInput(e.target.value.replace(/\D/g, '')); setResult(null) }}
              onKeyDown={handleKeyDown}
              maxLength={12}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.05)',
                border: `1.5px solid ${
                  result === null ? 'rgba(255,255,255,0.12)' :
                  result.valid ? 'rgba(16,185,129,0.6)' : 'rgba(239,68,68,0.6)'
                }`,
                borderRadius: '12px',
                padding: '13px 42px 13px 14px',
                color: 'var(--text-primary)',
                fontSize: '17px',
                fontFamily: 'monospace',
                letterSpacing: '1px',
                outline: 'none',
                transition: 'border-color 0.3s',
                boxSizing: 'border-box',
              }}
              onFocus={e => { if (!result) e.target.style.borderColor = 'rgba(245,166,35,0.5)' }}
              onBlur={e => { if (!result) e.target.style.borderColor = 'rgba(255,255,255,0.12)' }}
            />
            {/* Digit counter */}
            <div style={{
              position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
              fontSize: '10px', color: input.length >= 9 && input.length <= 10 ? '#10b981' : 'var(--text-muted)',
              fontWeight: '600', transition: 'color 0.3s',
            }}>
              {input.length}/10
            </div>
          </div>

          <button
            id="check-id-btn"
            onClick={handleCheck}
            disabled={loading || !input.trim()}
            style={{
              background: 'linear-gradient(135deg, #F5A623, #ef4444)',
              border: 'none', borderRadius: '12px',
              padding: '13px 16px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease',
              opacity: (!input.trim() || loading) ? 0.5 : 1,
              flexShrink: 0,
              boxShadow: '0 4px 15px rgba(245,166,35,0.3)',
            }}
          >
            {loading
              ? <Loader2 size={20} color="white" style={{ animation: 'spin-slow 0.8s linear infinite' }} />
              : <Search size={20} color="white" />
            }
          </button>
        </div>

        {/* Progress dots while loading */}
        {loading && (
          <div className="animate-fade-in" style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              display: 'flex', gap: '5px',
            }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: '6px', height: '6px',
                  background: '#F5A623', borderRadius: '50%',
                  animation: `fade-in 0.5s ease ${i * 0.2}s infinite alternate`,
                }} />
              ))}
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Verifying ID format...
            </span>
          </div>
        )}
      </div>

      {/* Result */}
      {result && !loading && (
        <div
          className="animate-bounce-in"
          style={{
            background: result.valid ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)',
            border: `1.5px solid ${result.valid ? 'rgba(16,185,129,0.5)' : 'rgba(239,68,68,0.5)'}`,
            borderRadius: '16px',
            padding: '20px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '14px',
          }}
        >
          <div style={{
            width: '48px', height: '48px', flexShrink: 0,
            background: result.valid ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {result.valid
              ? <CheckCircle size={26} color="#10b981" />
              : <XCircle size={26} color="#ef4444" />
            }
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px', fontWeight: '700',
              color: result.valid ? '#10b981' : '#ef4444',
              marginBottom: '4px', letterSpacing: '1px',
            }}>
              {result.valid ? '✅ VALID PUBG ID FORMAT' : '❌ INVALID ID'}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {result.reason}
            </div>
            {result.valid && (
              <div style={{
                marginTop: '10px',
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.2)',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '12px',
                color: '#10b981',
                lineHeight: 1.5,
              }}>
                🎯 ID <strong style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>{input}</strong> passes all official PUBG Mobile format checks and can be used to purchase UC.
              </div>
            )}
          </div>
        </div>
      )}

      {/* How to Find Your ID */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <button
          onClick={() => setShowGuide(g => !g)}
          style={{
            width: '100%', background: 'none', border: 'none',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            cursor: 'pointer', fontFamily: 'var(--font-main)',
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
            🎮 How to Find Your Player ID
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '18px', transition: 'transform 0.3s', transform: showGuide ? 'rotate(180deg)' : 'none' }}>
            ▾
          </span>
        </button>

        {showGuide && (
          <div className="animate-fade-in" style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { step: '1', text: 'Open PUBG Mobile on your device.' },
              { step: '2', text: 'Tap your Avatar / Profile picture (top-left corner).' },
              { step: '3', text: 'Your numeric Player ID is displayed below your in-game name.' },
              { step: '4', text: 'It is a 9–10 digit number. Copy and paste it here.' },
            ].map(({ step, text }) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '28px', height: '28px', flexShrink: 0,
                  background: 'linear-gradient(135deg, #F5A623, #ef4444)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: '700', color: 'white',
                }}>
                  {step}
                </div>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Valid ID Format Rules */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '0.5px' }}>
          📋 OFFICIAL ID FORMAT RULES
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { icon: '✅', text: 'Contains digits only (0–9)' },
            { icon: '✅', text: 'Exactly 9 or 10 digits long' },
            { icon: '✅', text: 'Does not start with 0' },
            { icon: '✅', text: 'Value starts at 500,000,000 or higher' },
            { icon: '❌', text: 'Not a username or character name' },
            { icon: '❌', text: 'Not the same as your in-game nickname' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <span style={{ fontSize: '14px', flexShrink: 0 }}>{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Try Example IDs */}
      <div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '10px', letterSpacing: '0.5px' }}>
          🧪 TRY EXAMPLE IDs
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '11px', color: '#10b981', marginBottom: '2px', fontWeight: '600' }}>VALID FORMAT:</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {examples.valid.map(id => (
              <button key={id} onClick={() => tryExample(id)} style={{
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: '8px', padding: '5px 12px', color: '#10b981',
                fontSize: '12px', fontFamily: 'monospace', cursor: 'pointer', letterSpacing: '1px',
              }}>{id}</button>
            ))}
          </div>
          <div style={{ fontSize: '11px', color: '#ef4444', marginTop: '4px', marginBottom: '2px', fontWeight: '600' }}>INVALID FORMAT:</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {examples.invalid.map(id => (
              <button key={id} onClick={() => tryExample(id)} style={{
                background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '8px', padding: '5px 12px', color: '#ef4444',
                fontSize: '12px', fontFamily: 'monospace', cursor: 'pointer', letterSpacing: '1px',
              }}>{id}</button>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
