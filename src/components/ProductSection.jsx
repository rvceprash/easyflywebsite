// src/components/ProductSection.jsx
import './ProductSection.css'
import Section from './Section'

function ProductSection() {
  return (
    <Section
      id="product"
      label="Product"
      title="EasyFly.ai — conversational flight search and booking"
    >
      <div className="product-grid">
        <div className="product-column">
          <ul className="product-list">
            <li>
              <strong>Conversational search:</strong> users type natural language
              requests instead of filling rigid forms.
            </li>
            <li>
              <strong>Amadeus integration:</strong> realtime flight availability,
              pricing, and route options.
            </li>
            <li>
              <strong>Smart recommendations:</strong> flexible dates, nearby airports,
              and better routes suggested automatically.
            </li>
            <li>
              <strong>Payments (coming soon):</strong> Stripe-based checkout for
              bookings.
            </li>
            <li>
              <strong>B2B agent-to-agent mode:</strong> other startups can call
              EasyFly as an “agent” via API/webhook to complete bookings.
            </li>
          </ul>
        </div>

        <div className="product-column">
          <div className="product-card">
            <h3 className="product-card-title">Product Status</h3>
            <ul className="product-list product-list-tight">
              <li>✅ Text-based chatbot working via Google Conversational Agent</li>
              <li>✅ FastAPI backend on Google Cloud Run (prototype)</li>
              <li>✅ Amadeus-powered flight search & pricing</li>
              <li>✅ Stripe integration in progress</li>
              <li>🔄 B2B API & partner sandbox planned</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default ProductSection