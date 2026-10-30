"use client";

import { usePathname } from "next/navigation";

/** Hide public chrome on /admin without making children client components. */
export default function AdminHide({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return children;
}
