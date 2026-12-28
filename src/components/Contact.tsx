import ContactItem from './ContactItem';
import contactInfo from '../data/contact';

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>If you would like to get in touch, please reach out via email or connect with me on LinkedIn.</p>
      <ul>
        {Object.entries(contactInfo).map(([key, { icon, href } ]) => (
          <li key={key}>
            <ContactItem icon={icon}
            label={key}href={href} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact;