// src/components/DemoSection.jsx
import './DemoSection.css'
import Section from './Section'
import demoVideo from '../assets/easyfly.mov'  // ✅ exact path & name

function DemoSection() {
  return (
    <Section id="demo" label="Demo" title="See EasyFly.ai in action">
      <div className="demo-grid">
        <div className="demo-text">
          <p>
            This demo shows the current text-based EasyFly agent handling a
            natural language travel request, calling tools, and returning
            structured flight options.
          </p>
          <p className="demo-note">
            Voice mode (Gemini + ElevenLabs) and end-to-end booking flows are on
            the roadmap, along with expanded hotel and car support.
          </p>
        </div>

        <div className="demo-video-wrapper">
          <video
            className="demo-video"
            controls
            src={demoVideo}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </Section>
  )
}

export default DemoSection