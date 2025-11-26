// src/components/Section.jsx
import './Section.css'

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-inner">
        {label && <p className="section-label">{label}</p>}
        {title && <h2 className="section-title">{title}</h2>}
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}

export default Section