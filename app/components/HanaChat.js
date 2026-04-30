'use client'
import { useState, useRef, useEffect } from 'react'

const QUICK_TOPICS = [
  { icon: '🔮', label: 'My Risk Profile', prompt: 'Please analyze my investment risk profile. Start with the first question.' },
  { icon: '📊', label: 'IDX Stock Analysis', prompt: 'What IDX stocks are worth watching right now and what should I analyze?' },
  { icon: '₿', label: 'Crypto Overview', prompt: 'Give me a wise crypto investment strategy overview for beginners.' },
  { icon: '🏦', label: 'Mutual Funds Guide', prompt: 'Explain the types of mutual funds and which is suitable for beginners.' },
  { icon: '⚖️', label: 'Portfolio Diversification', prompt: 'How do I properly diversify my investment portfolio?' },
  { icon: '💰', label: 'Start Investing', prompt: 'I want to start investing. Where should I begin?' },
]

function HanaFace({ size = 110 }) {
  return (
    <svg viewBox="0 0 110 110" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2a1060" />
          <stop offset="100%" stopColor="#0d0820" />
        </radialGradient>
        <radialGradient id="skinGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fde8d0" />
          <stop offset="100%" stopColor="#f4c9a0" />
        </radialGradient>
        <radialGradient id="eyeGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="60%" stopColor="#c9a84c" />
          <stop offset="100%" stopColor="#7a5010" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <circle cx="55" cy="55" r="55" fill="url(#bgGrad)" />
      <ellipse cx="55" cy="35" rx="30" ry="34" fill="#c8c8e0" />
      <path d="M25 45 Q18 65 22 85 Q28 80 30 70 Q28 58 30 48Z" fill="#b0b0d0" />
      <path d="M85 45 Q92 65 88 85 Q82 80 80 70 Q82 58 80 48Z" fill="#b0b0d0" />
      <path d="M38 20 Q55 14 70 22 Q62 18 55 18 Q47 18 38 20Z" fill="#e8e8f8" opacity="0.8" />
      <ellipse cx="55" cy="58" rx="22" ry="25" fill="url(#skinGrad)" />
      <ellipse cx="55" cy="38" rx="5" ry="3" fill="#c9a84c" opacity="0.9" filter="url(#glow)" />
      <circle cx="55" cy="38" r="2" fill="#ffe066" filter="url(#glow)" />
      <ellipse cx="46" cy="56" rx="6" ry="5" fill="white" />
      <ellipse cx="46" cy="57" rx="4.5" ry="4" fill="url(#eyeGrad)" />
      <circle cx="46" cy="57" r="2.5" fill="#3a2000" />
      <circle cx="44.5" cy="55.5" r="1" fill="white" opacity="0.9" />
      <path d="M40 53 Q43 51 46 52" stroke="#2a1020" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="64" cy="56" rx="6" ry="5" fill="white" />
      <ellipse cx="64" cy="57" rx="4.5" ry="4" fill="url(#eyeGrad)" />
      <circle cx="64" cy="57" r="2.5" fill="#3a2000" />
      <circle cx="62.5" cy="55.5" r="1" fill="white" opacity="0.9" />
      <path d="M58 53 Q61 51 64 52" stroke="#2a1020" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M53 64 Q55 67 57 64" stroke="#d4a480" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M49 71 Q55 75 61 71" stroke="#c08060" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M28 40 Q32 28 42 24 Q50 20 55 22 Q60 20 68 24 Q78 28 82 40 Q75 36 70 35 Q62 30 55 32 Q48 30 40 35 Q35 36 28 40Z" fill="#d0d0e8" />
      <path d="M40 35 Q38 45 42 50" stroke="#b8b8d8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M55 32 Q55 42 56 47" stroke="#b8b8d8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M70 35 Q72 45 68 50" stroke="#b8b8d8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M33 82 Q40 88 55 90 Q70 88 77 82 Q72 95 55 98 Q38 95 33 82Z" fill="#1a0840" />
      <path d="M38 83 Q45 88 55 89 Q65 88 72 83" stroke="#c9a84c" strokeWidth="1" fill="none" />
      <ellipse cx="46" cy="57" rx="5" ry="4.5" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
      <ellipse cx="64" cy="57" rx="5" ry="4.5" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
    </svg>
  )
}

function MessageBubble({ msg }) {
  return (
    <div className={`message ${msg.role}`}>
      <div className="msg-avatar">
        {msg.role === 'assistant' ? <HanaFace size={34} /> : '👤'}
      </div>
      <div className="msg-bubble">
        {msg.content.split('\n').map((line, i) => (
          <span key={i}>{line}{i < msg.content.split('\n').length - 1 && <br />}</span>
        ))}
      </div>
    </div>
  )
}

export default function HanaChat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleNewChat = () => {
    setMessages([])
    setInput('')
  }

  const sendMessage = async (text) => {
    const userText = text || input.trim()
    if (!userText || loading) return

    const newMessages = [...messages, { role: 'user', content: userText }]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const data = await res.json()
      setMessages([...newMessages, { role: 'assistant', content: data.reply || data.error }])
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: "The oracle's vision is temporarily clouded... Please try again." }])
    }

    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="app-wrapper">
      <header className="header">
        <div className="header-logo">🔮</div>
        <div>
          <div className="header-title">HANA</div>
          <div className="header-sub">Holistic AI Numerical Analyst</div>
        </div>
        <div className="header-right">
          <button className="new-chat-btn" onClick={handleNewChat}>
            ✦ New Chat
          </button>
          <div className="header-badge">Powered by AI</div>
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <div className="hana-portrait">
            <div className="portrait-orb">
              <div className="portrait-face">
                <HanaFace size={106} />
              </div>
            </div>
            <div className="hana-name">HANA</div>
            <div className="hana-title">Financial Oracle · AI Agent</div>
            <div className="hana-status">
              <div className="status-dot" />
              Oracle Active
            </div>
          </div>

          <div className="quick-topics">
            <h4>✦ Quick Consult</h4>
            {QUICK_TOPICS.map((t) => (
              <button
                key={t.label}
                className="topic-btn"
                onClick={() => sendMessage(t.prompt)}
                disabled={loading}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <div style={{ padding: '0 16px 12px' }}>
            <button className="sidebar-new-chat-btn" onClick={handleNewChat}>
              ＋ New Chat
            </button>
          </div>

          <div className="disclaimer">
            ⚠️ HANA is an AI — not a licensed financial advisor. All information is for educational purposes only. Always do your own research before investing.
          </div>
        </aside>

        <div className="chat-area">
          <div className="messages-container">
            {messages.length === 0 && !loading ? (
              <div className="welcome-screen">
                <div className="welcome-rune">🔮</div>
                <div className="welcome-title">Welcome</div>
                <p className="welcome-desc">
                  I am HANA, the Financial Oracle. Ask me anything about investments, stocks, crypto, or mutual funds — and I will guide you with the wisdom of data and analysis.
                </p>
                <p style={{ color: 'var(--gold)', fontSize: '0.8rem', marginTop: 8 }}>
                  ✦ Choose a topic from the sidebar or type your question ✦
                </p>
              </div>
            ) : (
              messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)
            )}

            {loading && (
              <div className="message assistant">
                <div className="msg-avatar"><HanaFace size={34} /></div>
                <div className="msg-bubble">
                  <div className="typing-dots">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="input-bar">
            <div className="input-row">
              <textarea
                ref={textareaRef}
                className="chat-input"
                placeholder="Ask HANA anything... (Enter to send, Shift+Enter for new line)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                onInput={(e) => {
                  e.target.style.height = 'auto'
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
                }}
              />
              <button
                className="send-btn"
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
              >
                ➤
              </button>
            </div>
            <div className="input-hint">HANA · AI Financial Oracle — Not financial advice</div>
          </div>
        </div>
      </div>
    </div>
  )
}