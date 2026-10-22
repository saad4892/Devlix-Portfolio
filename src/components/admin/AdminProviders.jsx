"use client";

import { AdminToastProvider } from "@/components/admin/AdminToast";

export default function AdminProviders({ children }) {
  return <AdminToastProvider>{children}</AdminToastProvider>;
}
