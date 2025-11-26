import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import ProductSection from './components/ProductSection.jsx'
import TechSection from './components/TechSection.jsx'  
import HowItWorksSection from './components/HowItWorksSection.jsx'
import DemoSection from './components/DemoSection.jsx'
import TeamSection from './components/TeamSection.jsx'
import ContactSection from './components/ContactSection.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <main className="app-main">
        <Hero />
        <ProductSection />
        <HowItWorksSection />
        <TechSection />
        <DemoSection />
        <TeamSection />
        <ContactSection />
      </main>
    </>
    
  )
}

export default App
