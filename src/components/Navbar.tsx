import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav>
      <ul className={styles.navbar}>
        <li>
          <a href="#hero">Home</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar