import type { IconType } from "react-icons/lib";

function ContactItem({ icon, label, href }: { icon: IconType; label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {icon({ size: 50, color: "var(--text-primary)" })}
      <span className="label">{label}</span>
    </a>
  );
}

export default ContactItem;