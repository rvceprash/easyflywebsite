// src/components/TeamSection.jsx
import './TeamSection.css'
import Section from './Section'

function TeamSection() {
  return (
    <Section
      id="team"
      label="Team & company"
      title="Built by founders at the intersection of AI, cloud, and travel"
    >
      <div className="team-grid">
        <div className="team-card">
          <h3 className="team-card-title">Founding team</h3>
          <ul className="team-list">
            <li>
              <strong>Founders:</strong> Prashanth (Founder) Masters in CS and AI Product Design @ MIT and Sushma
              (Co-Founder) BS in CS and Analytics @ Harvad, with experience across Humana, Oracle, Infosys,
              Capgemini, and BrightSprings. 
            </li>
            <li>
              Hands-on with Python, FastAPI, Google Cloud (Cloud Run, Firestore),
              Dialogflow / Conversational Agent, Amadeus APIs, Firebase, and
              modern frontend frameworks.
            </li>
            <li>
              Presented EasyFly.ai at the Global AI Summit (Nov 16, 2025) in
              Santa Clara, with strong interest from investors and builders.
            </li>
          </ul>

          <p className="team-note">
            Detailed founder profiles and background are available on LinkedIn and
            the AIBIGENI company site.
          </p>
        </div>

        <div className="team-company">
          <h3 className="team-company-title">AIBIGENI, Inc</h3>
          <p className="team-company-text">
            EasyFly.ai is a product of <strong>AIBIGENI, Inc</strong>, a Delaware
            C-Corp focused on building AI-native vertical agents across travel,
            Health&Welness, and other domains.
          </p>

          <ul className="team-company-list">
            <li>📍 Based in Louisville, Kentucky (USA)</li>
            <li>🏛️ Delaware C-Corp</li>
            <li>📅 Established: 2025</li>
            <li>🚀 Stage: Testflight/ early partner validation for EasyFly.ai</li>
          </ul>

          <p className="team-company-text">
            We are actively engaging investors and early design partners for the
            EasyFly.ai product.
          </p>
        </div>
      </div>
    </Section>
  )
}

export default TeamSection