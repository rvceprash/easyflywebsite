// src/components/HowItWorksSection.jsx
import './HowItWorksSection.css'
import Section from './Section'

function HowItWorksSection() {
  return (
    <Section
      id="how-it-works"
      label="How it works"
      title="From vague ask ➜ to booked flight"
    >
      <div className="hiw-steps">
        <div className="hiw-step">
          <span className="hiw-step-number">1</span>
          <h3 className="hiw-step-title">Ask in natural language</h3>
          <p className="hiw-step-text">
            The traveler (or partner agent) describes their intent: dates, budget,
            preferences, or even vague requests like “next weekend somewhere warm.”
          </p>
        </div>

        <div className="hiw-step">
          <span className="hiw-step-number">2</span>
          <h3 className="hiw-step-title">LLM interprets &amp; calls tools</h3>
          <p className="hiw-step-text">
            Google Conversational Agent + Gemini parse the query, build search
            parameters, and call Amadeus and internal tools.
          </p>
        </div>

        <div className="hiw-step">
          <span className="hiw-step-number">3</span>
          <h3 className="hiw-step-title">Rank and explain results</h3>
          <p className="hiw-step-text">
            EasyFly formats options with pros/cons: layover times, total duration,
            loyalty programs, and price vs flexibility.
          </p>
        </div>

        <div className="hiw-step">
          <span className="hiw-step-number">4</span>
          <h3 className="hiw-step-title">One-click booking (coming soon)</h3>
          <p className="hiw-step-text">
            Stripe-powered booking flow with saved traveler profiles and receipts
            for both consumers and B2B partners.
          </p>
        </div>
      </div>
    </Section>
  )
}

export default HowItWorksSection