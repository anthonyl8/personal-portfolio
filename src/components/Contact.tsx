import ContactItem from './ContactItem';
import contactInfo from '../data/contact';
import styles from './Contact.module.css';

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className={styles.content}>
        <p>Got a question, opportunity, or just want to chat? Feel free to reach out. I'd love to hear from you!</p>
        <ul>
            {Object.entries(contactInfo).map(([key, { icon, href } ]) => (
            <li key={key}>
                <ContactItem icon={icon}
                label={key}href={href} />
            </li>
            ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact;