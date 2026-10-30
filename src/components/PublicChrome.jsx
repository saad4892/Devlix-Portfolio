"use client";

import PageTransition from "@/components/PageTransition";

/** Always-on chrome so nav click handlers are ready immediately (no late chunk). */
export default function PublicChrome({ logoUrl }) {
  return <PageTransition logoUrl={logoUrl} />;
}
