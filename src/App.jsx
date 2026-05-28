import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import WhatIsTour from './components/WhatIsTour.jsx'
import FamiliesHighlight from './components/FamiliesHighlight.jsx'
import Benefits from './components/Benefits.jsx'
import Demo from './components/Demo.jsx'
import Included from './components/Included.jsx'
import Investment from './components/Investment.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="font-sans text-ink bg-cream antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatIsTour />
        <FamiliesHighlight />
        <Benefits />
        <Demo />
        <Included />
        <Investment />
      </main>
      <Footer />
    </div>
  )
}
