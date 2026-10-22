import * as SiIcons from "react-icons/si";

/** Legacy short keys used in older seed/admin data */
const ALIASES = {
  wordpress: "SiWordpress",
  dotnet: "SiDotnet",
  nodejs: "SiNodedotjs",
  react: "SiReact",
  nextjs: "SiNextdotjs",
  tailwind: "SiTailwindcss",
  typescript: "SiTypescript",
  mongodb: "SiMongodb",
};

function toSiName(key) {
  if (!key) return "SiReact";
  if (ALIASES[key]) return ALIASES[key];
  if (key.startsWith("Si") && SiIcons[key]) return key;
  // e.g. "nextdotjs" → "SiNextdotjs"
  const pascal = `Si${key.charAt(0).toUpperCase()}${key.slice(1)}`;
  if (SiIcons[pascal]) return pascal;
  return "SiReact";
}

export function resolveStackIconKey(key) {
  return toSiName(key);
}

export function getStackIcon(key) {
  const name = toSiName(key);
  return SiIcons[name] || SiIcons.SiReact;
}

export function getStackIconLabel(key) {
  const name = toSiName(key);
  return name.replace(/^Si/, "").replace(/([a-z])([A-Z])/g, "$1 $2");
}

let cachedList = null;

/** All Simple Icons from react-icons/si for the picker */
export function listStackIcons() {
  if (cachedList) return cachedList;
  cachedList = Object.keys(SiIcons)
    .filter((name) => name.startsWith("Si") && typeof SiIcons[name] === "function")
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({
      key: name,
      label: name.replace(/^Si/, ""),
      Icon: SiIcons[name],
    }));
  return cachedList;
}
