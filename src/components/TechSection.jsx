// src/components/TechSection.jsx
import './TechSection.css'
import Section from './Section'

function TechSection() {
  return (
    <Section
      id="tech"
      label="Technology"
      title="Built on Google Cloud + a modern travel stack"
    >
      <div className="tech-grid">
        <div className="tech-card">
          <h3 className="tech-card-title">AI &amp; Conversation</h3>
          <ul className="tech-list">
            <li>Google Conversational Agent</li>
            <li>Gemini fallback for vague or complex queries</li>
            <li>Agent-style orchestration of tools and APIs</li>
          </ul>
        </div>

        <div className="tech-card">
          <h3 className="tech-card-title">Backend &amp; Infra</h3>
          <ul className="tech-list">
            <li>Python FastAPI backend</li>
            <li>Deployed to Google Cloud Run</li>
            <li>Firestore / database planned for persistence</li>
          </ul>
        </div>

        <div className="tech-card">
          <h3 className="tech-card-title">Travel &amp; Payments</h3>
          <ul className="tech-list">
            <li>Amadeus flight APIs for search &amp; pricing</li>
            <li>Stripe integration for checkout (in progress)</li>
            <li>Future expansion into hotels, cars, experiences</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default TechSection