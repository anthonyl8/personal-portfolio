import type { IconType } from "react-icons/lib";
import styles from './ContactItem.module.css';

function ContactItem({ icon: Icon, label, href }: { icon: IconType; label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
      <Icon size={50} />
      <span>{label}</span>
    </a>
  );
}

export default ContactItem;