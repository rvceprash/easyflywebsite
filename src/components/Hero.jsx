// src/components/Hero.jsx
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        {/* Left side: text */}
        <div className="hero-left">
          <p className="hero-pill">AI-native flight assistant</p>

          <h1 className="hero-title">
            Book flights by <span>chatting</span>,
            <br />
            not by filling forms.
          </h1>

          <p className="hero-subtitle">
            EasyFly.ai lets travelers search, compare, and book flights through a
            conversational AI agent — powered by Amadeus, Google Cloud, and Stripe
            (coming soon).
          </p>

          <div className="hero-actions">
            <a href="#demo" className="hero-btn hero-btn-primary">
              Watch demo
            </a>
            <a href="#partners" className="hero-btn hero-btn-outline">
              For B2B partners
            </a>
          </div>

          <p className="hero-meta">
            Built by AIBIGENI, Inc · Product Testing in progress · Pitched at Global AI Summit
            (Nov 16, 2025)
          </p>
        </div>

        {/* Right side: chat sample card */}
        <div className="hero-right">
          <div className="hero-card">
            <p className="hero-card-label">Sample chat</p>

            <div className="hero-chat-bubble hero-chat-user">
              “Find me a round-trip from Louisville to San Francisco next Friday,
              evening arrival, under $500.”
            </div>

            <div className="hero-chat-bubble hero-chat-bot">
              “Here are 3 options from Delta, United, and Southwest. The best
              value is Delta 123 at 5:45 PM for $462. Do you want to book with
              your saved traveler profile?”
            </div>

            <div className="hero-card-footer">
              <span className="hero-dot" />
              Powered by Gemini + Amadeus
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero