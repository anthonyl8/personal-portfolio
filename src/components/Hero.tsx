import heroImg from '../assets/headshot.webp';
import TechMarquee from './TechMarquee';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.intro}>
          <h1>Anthony Lu</h1>
          <p className={styles.subtitle}>Computer Engineering @ UBC  &#8901; Software Developer</p>
          <p className={styles.description}>I enjoy building reliable, customer-first systems that handle messy, real-world data.</p>
          <a className={styles.resume} href="https://drive.google.com/file/d/1lfp_PkjYGatHcOSNgxXO5SyFpq5DLjOi/view?usp=sharing" target="_blank" rel="noopener noreferrer">View Resume</a>
        </div>
        <img className={styles.headshot} src={heroImg} alt="Anthony Lu Headshot"/>
      </div>
      <TechMarquee />
    </section>
  )
}

export default Hero;