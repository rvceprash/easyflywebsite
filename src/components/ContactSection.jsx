// src/components/ContactSection.jsx
import './ContactSection.css'
import Section from './Section'

function ContactSection() {
  return (
    <Section
      id="contact"
      label="Contact"
      title="Talk to us"
    >
      <div className="contact-grid">
        <div className="contact-main">
          <p className="contact-text">
            Whether you&apos;re an investor, a travel or fintech startup, or a
            creator building a travel experience, we&apos;d love to connect.
          </p>

          <ul className="contact-list">
            <li>
              📧 General &amp; founder contact:{' '}
              <a href="mailto:reachme@aibigeni.com">reachme@aibigeni.com</a>
            </li>
            <li>
              🛠 Product &amp; support:{' '}
              <a href="mailto:support@aibigeni.com">support@aibigeni.com</a>
            </li>
            <li>🌐 Company: AIBIGENI, Inc — Delaware C-Corp</li>
            <li>📍 Location: Louisville, Kentucky, USA</li>
          </ul>
        </div>

        <div className="contact-card">
          <h3 className="contact-card-title">For partners &amp; investors</h3>
          <ul className="contact-card-list">
            <li>Early access to EasyFly.ai sandbox and APIs</li>
            <li>Co-designing agent-to-agent booking workflows</li>
            <li>Exploring creator-led and B2B travel experiences</li>
          </ul>
          <p className="contact-note">
            Please mention your role (investor, startup, creator, etc.) and
            “EasyFly.ai” in the subject line for faster routing.
          </p>
        </div>
      </div>
    </Section>
  )
}

export default ContactSection