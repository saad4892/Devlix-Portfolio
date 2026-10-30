import { revalidatePath, revalidateTag } from "next/cache";

/**
 * Bust public site cache after CMS saves.
 * Use { expire: 0 } so the next request waits for fresh data
 * (not stale-while-revalidate from profile "max").
 */
export function revalidatePublicSite() {
  const tags = [
    "cms",
    "site-settings",
    "home",
    "services",
    "packages",
    "blogs",
    "reviews",
    "pages",
    "portfolio",
    "team",
  ];

  for (const tag of tags) {
    try {
      revalidateTag(tag, { expire: 0 });
    } catch {
      /* ignore */
    }
  }

  const paths = [
    "/",
    "/blogs",
    "/portfolio",
    "/services",
    "/team",
    "/admin",
  ];

  try {
    revalidatePath("/", "layout");
  } catch {
    /* ignore */
  }

  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      /* ignore */
    }
  }
}
