import {
  FaBehance,
  FaDiscord,
  FaDribbble,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMedium,
  FaPinterestP,
  FaRedditAlien,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { FiGlobe, FiMail } from "react-icons/fi";

const ICONS = {
  FaLinkedinIn,
  FaXTwitter,
  FaGithub,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaDiscord,
  FaTiktok,
  FaBehance,
  FaDribbble,
  FaTelegram,
  FaPinterestP,
  FaRedditAlien,
  FaMedium,
  FiGlobe,
  FiMail,
};

/** Curated social / contact icons for footer CMS */
export const SOCIAL_ICON_OPTIONS = [
  { key: "FaLinkedinIn", label: "LinkedIn" },
  { key: "FaXTwitter", label: "X / Twitter" },
  { key: "FaGithub", label: "GitHub" },
  { key: "FaInstagram", label: "Instagram" },
  { key: "FaFacebookF", label: "Facebook" },
  { key: "FaYoutube", label: "YouTube" },
  { key: "FaWhatsapp", label: "WhatsApp" },
  { key: "FaDiscord", label: "Discord" },
  { key: "FaTiktok", label: "TikTok" },
  { key: "FaBehance", label: "Behance" },
  { key: "FaDribbble", label: "Dribbble" },
  { key: "FaTelegram", label: "Telegram" },
  { key: "FaPinterestP", label: "Pinterest" },
  { key: "FaRedditAlien", label: "Reddit" },
  { key: "FaMedium", label: "Medium" },
  { key: "FiGlobe", label: "Website" },
  { key: "FiMail", label: "Email" },
];

export function getSocialIcon(key) {
  return ICONS[key] || FiGlobe;
}

export function getSocialIconLabel(key) {
  return SOCIAL_ICON_OPTIONS.find((o) => o.key === key)?.label || key || "Icon";
}

/** Normalize legacy { linkedin, twitter, github } → socialLinks[] */
export function normalizeSocialLinks(settings = {}) {
  if (Array.isArray(settings.socialLinks) && settings.socialLinks.length) {
    return settings.socialLinks
      .map((s) => ({
        label: String(s?.label || "").trim(),
        href: String(s?.href || "").trim(),
        icon: String(s?.icon || "FiGlobe").trim() || "FiGlobe",
      }))
      .filter((s) => s.href);
  }

  const legacy = settings.socials || {};
  const out = [];
  if (legacy.linkedin) {
    out.push({
      label: "LinkedIn",
      href: legacy.linkedin,
      icon: "FaLinkedinIn",
    });
  }
  if (legacy.twitter) {
    out.push({ label: "X", href: legacy.twitter, icon: "FaXTwitter" });
  }
  if (legacy.github) {
    out.push({ label: "GitHub", href: legacy.github, icon: "FaGithub" });
  }
  return out;
}
