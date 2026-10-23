import { revalidatePath, revalidateTag } from "next/cache";

/** Bust public site cache after CMS saves (fixes “second save” lag). */
export function revalidatePublicSite() {
  try {
    revalidateTag("site-settings");
  } catch {
    /* ignore */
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
