import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience';
import Projects from './components/Projects'
import Contact from './components/Contact'
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Analytics />
    </>
  )
}

export default App
