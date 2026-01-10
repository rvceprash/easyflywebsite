// src/components/TechSection.jsx
import './TechSection.css'
import Section from './Section'

function TechSection() {
  return (
    <Section
      id="tech"
      label="Technology"
      title="Built on Google Cloud with proprietary agent orchestration"
    >
      <div className="tech-grid">
        <div className="tech-card">
          <h3 className="tech-card-title">AI &amp; Conversation</h3>
          <ul className="tech-list">
            <li>Google Conversational Agent / Dialogflow CX</li>
            <li>Gemini fallback for vague or complex queries</li>
            <li>Tool-calling / agent-style orchestration of APIs</li>
          </ul>
        </div>

        <div className="tech-card">
          <h3 className="tech-card-title">Proprietary Technology</h3>
          <ul className="tech-list">
            <li>
              Intent → constraints extraction (cities, dates, flexibility,
              preferences)
            </li>
            <li>
              Orchestration layer to convert natural language into structured
              flight searches
            </li>
            <li>
              Ranking + explanation logic to recommend flight options
              (price/time/constraints)
            </li>
            <li>
              Booking workflow design for consumer + future B2B partner
              automation
            </li>
          </ul>
        </div>

        <div className="tech-card">
          <h3 className="tech-card-title">Backend &amp; Infra</h3>
          <ul className="tech-list">
            <li>Python FastAPI backend</li>
            <li>Deployed on Google Cloud Run</li>
            <li>Firestore / database for persistence</li>
            <li>Firebase Auth for user identity</li>
          </ul>
        </div>

        <div className="tech-card">
          <h3 className="tech-card-title">Travel &amp; Payments</h3>
          <ul className="tech-list">
            <li>Amadeus flight APIs for real-time search &amp; pricing</li>
            <li>Stripe integration for checkout</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default TechSection