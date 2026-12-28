import heroImg from '../assets/headshot.png'
import TechMarquee from './TechMarquee';

function Hero() {
  return (
    <section id="hero">
      <img id="headshot"src={heroImg} alt="Anthony Lu Headshot"/>
      <h1>Hi, I'm Anthony Lu</h1>
      <p className="hero-subtitle">Computer Engineering @ UBC  &#8901; Builder</p>
      <TechMarquee />
    </section>
  )
}

export default Hero;