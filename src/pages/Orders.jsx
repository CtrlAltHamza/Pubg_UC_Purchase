import { useState, useEffect } from 'react'
import { Package, Clock, CheckCircle, XCircle, RefreshCw, Inbox } from 'lucide-react'

const statusConfig = {
  pending: { label: 'Pending', color: '#f59e0b', icon: Clock, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)' },
  processing: { label: 'Processing', color: '#00d4ff', icon: RefreshCw, bg: 'rgba(0,212,255,0.1)', border: 'rgba(0,212,255,0.3)' },
  delivered: { label: 'Delivered', color: '#10b981', icon: CheckCircle, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)' },
  cancelled: { label: 'Cancelled', color: '#ef4444', icon: XCircle, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)' },
}

const paymentIcons = {
  jazzcash: '📱',
  easypaisa: '💚',
  bank: '🏦',
  crypto: '🪙',
}

const paymentNames = {
  jazzcash: 'JazzCash',
  easypaisa: 'EasyPaisa',
  bank: 'Bank Transfer',
  crypto: 'USDT',
}

function formatDate(isoStr) {
  const d = new Date(isoStr)
  return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })
}

export default function Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(saved)
  }, [])

  const clearOrders = () => {
    localStorage.removeItem('orders')
    setOrders([])
  }

  return (
    <div className="page-wrapper" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '28px',
            fontWeight: '700',
            letterSpacing: '2px',
          }}>
            <span className="text-shimmer">MY ORDERS</span>
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {orders.length} order{orders.length !== 1 ? 's' : ''} total
          </p>
        </div>
        {orders.length > 0 && (
          <button
            onClick={clearOrders}
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '10px',
              padding: '8px 14px',
              color: '#ef4444',
              fontSize: '12px',
              cursor: 'pointer',
              fontFamily: 'var(--font-main)',
            }}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '40vh',
          gap: '16px',
          textAlign: 'center',
        }}>
          <div style={{
            width: '80px', height: '80px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Inbox size={36} color="var(--text-muted)" />
          </div>
          <div>
            <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px' }}>
              No Orders Yet
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Your purchase history will appear here
            </p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {orders.map((order) => {
            const status = statusConfig[order.status] || statusConfig.pending
            const StatusIcon = status.icon

            return (
              <div
                key={order.id}
                className="glass-card"
                style={{
                  padding: '16px',
                  borderColor: status.border,
                }}
              >
                {/* Order Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>
                      {order.id}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {formatDate(order.date)}
                    </div>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    background: status.bg,
                    border: `1px solid ${status.border}`,
                    borderRadius: '20px',
                    padding: '4px 10px',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: status.color,
                  }}>
                    <StatusIcon size={11} />
                    {status.label}
                  </div>
                </div>

                {/* Order Body */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px',
                  background: 'rgba(245,158,11,0.06)',
                  border: '1px solid rgba(245,158,11,0.15)',
                  borderRadius: '10px',
                  marginBottom: '10px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '38px', height: '38px',
                      background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '10px', color: 'white',
                    }}>UC</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: '#f59e0b' }}>
                        {order.pkg?.uc?.toLocaleString()} UC
                      </div>
                      {order.pkg?.bonus > 0 && (
                        <div style={{ fontSize: '11px', color: '#10b981' }}>+{order.pkg.bonus} Bonus</div>
                      )}
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)' }}>
                    Rs {order.pkg?.price?.toLocaleString()}
                  </div>
                </div>

                {/* Player & Payment Info */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '8px',
                    padding: '8px 10px',
                  }}>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '2px' }}>PLAYER</div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>
                      {order.player?.playerName}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                      #{order.player?.playerId}
                    </div>
                  </div>
                  <div style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '8px',
                    padding: '8px 10px',
                  }}>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '2px' }}>PAYMENT</div>
                    <div style={{ fontSize: '14px' }}>{paymentIcons[order.payment]}</div>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>
                      {paymentNames[order.payment] || order.payment}
                    </div>
                  </div>
                </div>

                {/* Action for pending */}
                {order.status === 'pending' && (
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      marginTop: '10px',
                      background: 'rgba(37,211,102,0.1)',
                      border: '1px solid rgba(37,211,102,0.3)',
                      borderRadius: '10px',
                      padding: '8px',
                      color: '#25d366',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}
                  >
                    💬 Send Payment Proof on WhatsApp
                  </a>
                )}
              </div>
            )
          })}
        </div>
      )}

    </div>
  )
}
