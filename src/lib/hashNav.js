/** Parse an in-app href into path + hash (empty hash if none). */
export function parseAppHref(href, origin = "http://local") {
  if (!href || typeof href !== "string") return null;
  const trimmed = href.trim();
  if (
    !trimmed ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("javascript:")
  ) {
    return null;
  }

  try {
    const url = new URL(trimmed, origin);
    return {
      pathname: url.pathname || "/",
      hash: url.hash || "",
      search: url.search || "",
      origin: url.origin,
    };
  } catch {
    return null;
  }
}

/** True when link only targets a section on the current page. */
export function isSamePageSection(href, currentPathname, origin) {
  const parsed = parseAppHref(href, origin);
  if (!parsed?.hash) return false;
  const path = parsed.pathname || "/";
  const current = currentPathname || "/";
  return path === current;
}

export function scrollToHash(hash, { behavior = "smooth" } = {}) {
  if (!hash || typeof document === "undefined") return false;
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: "start" });
  try {
    history.replaceState(null, "", `#${id}`);
  } catch {
    /* ignore */
  }
  return true;
}
