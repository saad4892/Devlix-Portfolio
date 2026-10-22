import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";

/** Opens the public frontend URL for a CMS item. */
export default function AdminViewLink({ href, title = "View on site" }) {
  if (!href) return null;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="admin-btn admin-btn-ghost !px-3"
      title={title}
      aria-label={title}
    >
      <FiExternalLink size={14} />
    </Link>
  );
}
