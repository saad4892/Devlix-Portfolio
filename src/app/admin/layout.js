import AdminProviders from "@/components/admin/AdminProviders";
import "./admin.css";

export const metadata = {
  title: "Devlix Admin",
  description: "Devlix content management",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <div className="admin-root min-h-screen bg-[#0b1216]">
      <AdminProviders>{children}</AdminProviders>
    </div>
  );
}
