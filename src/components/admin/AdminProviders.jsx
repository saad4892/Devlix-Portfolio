"use client";

import { AdminSaveProvider } from "@/components/admin/AdminSaveContext";
import { AdminToastProvider } from "@/components/admin/AdminToast";

export default function AdminProviders({ children }) {
  return (
    <AdminToastProvider>
      <AdminSaveProvider>{children}</AdminSaveProvider>
    </AdminToastProvider>
  );
}
