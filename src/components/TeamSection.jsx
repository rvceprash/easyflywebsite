// src/components/TeamSection.jsx
import './TeamSection.css'
import Section from './Section'

function TeamSection() {
  return (
    <Section
      id="team"
      label="Team & company"
      title="Built by a founder at the intersection of AI, cloud, and travel"
    >
      <div className="team-grid">
        <div className="team-card">
          <h3 className="team-card-title">Founder</h3>

          <ul className="team-list">
            <li>
              <strong>Prashanth Krishnamurthy</strong> — Founder (Owner)
              <br />
              <a
                href="https://www.linkedin.com/in/prashanth-k-chicago/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn Profile
              </a>
            </li>

            <li>
              Background: Masters in Computer Science, AI product & services from MIT &amp; full-stack
              systems.
            </li>

            <li>
              Built with: Python, FastAPI, Google Cloud (Cloud Run, Firestore),
              Conversational Agent / Dialogflow, Gemini LLM, Amadeus APIs, Firebase
              Auth, Stripe.
            </li>
          </ul>

          <h3 className="team-card-title" style={{ marginTop: 18 }}>
            Company
          </h3>

          <ul className="team-list">
            <li>
              🏢 Legal entity: <strong>AIBIGENI, Inc.</strong> (Delaware, USA)
            </li>
            <li>
              🌐 Product domain: <strong>EasyFly.ai</strong>
            </li>
            <li>📅 Established: 2025</li>
            <li>
              📩 Contact: <strong>reachme@easyfly.ai</strong>
            </li>
          </ul>

          <p className="team-company-text">
            EasyFly.ai is an AI-native, conversational flight booking platform.
            We are actively engaging early users and design partners.
          </p>
        </div>
      </div>
    </Section>
  )
}

export default TeamSection