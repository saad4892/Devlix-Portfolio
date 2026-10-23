"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiBox,
  FiBriefcase,
  FiFileText,
  FiImage,
  FiInbox,
  FiLayers,
  FiMail,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminStatSkeleton } from "@/components/admin/AdminSkeleton";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

const CARDS = [
  { key: "services", label: "Services", href: "/admin/services", icon: FiBriefcase },
  { key: "portfolios", label: "Portfolio", href: "/admin/portfolio", icon: FiImage },
  { key: "team", label: "Team", href: "/admin/team", icon: FiUsers },
  { key: "packages", label: "Packages", href: "/admin/packages", icon: FiBox },
  { key: "blogs", label: "Blogs", href: "/admin/blogs", icon: FiFileText },
  { key: "reviews", label: "Reviews", href: "/admin/reviews", icon: FiStar },
  { key: "leads", label: "Leads", href: "/admin/leads", icon: FiInbox },
  { key: "subscribers", label: "Subscribers", href: "/admin/subscribers", icon: FiMail },
  { key: "pages", label: "CMS Pages", href: "/admin/pages", icon: FiLayers },
];

export default function AdminDashboardPage() {
  const toast = useAdminToast();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [seeding, setSeeding] = useState(false);

  const load = () =>
    adminFetch("/api/admin/dashboard")
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.message));

  useEffect(() => {
    load();
  }, []);

  const runSeed = async () => {
    if (!confirm("Seed / refresh all default content into MongoDB?")) return;
    setSeeding(true);
    setError("");
    try {
      const res = await adminFetch("/api/admin/seed", { method: "POST" });
      toast.success(res.message || "Database seeded successfully");
      load();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <AdminShell
      title="Dashboard"
      subtitle="Overview of your Devlix content"
    >
      {error ? (
        <p className="mb-4 text-sm text-[var(--admin-danger)]">{error}</p>
      ) : null}

      {!stats ? (
        <AdminStatSkeleton count={CARDS.length} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {CARDS.map(({ key, label, href, icon: Icon }) => (
            <Link
              key={key}
              href={href}
              className="admin-card admin-stat block p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[var(--admin-primary-soft)] p-2.5 text-[var(--admin-primary)]">
                  <Icon size={18} />
                </span>
                <span className="text-xs text-[var(--admin-muted)]">Manage</span>
              </div>
              <p className="mt-6 text-3xl font-medium tracking-tight">
                {stats[key] ?? 0}
              </p>
              <p className="mt-1 text-sm text-[var(--admin-muted)]">{label}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="admin-card mt-6 p-6">
        <h2 className="text-lg font-medium">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/home" className="admin-btn admin-btn-primary">
            Edit Home
          </Link>
          <Link href="/admin/services" className="admin-btn admin-btn-ghost">
            Add Service
          </Link>
          <Link href="/admin/portfolio" className="admin-btn admin-btn-ghost">
            Portfolio
          </Link>
          <Link href="/admin/team" className="admin-btn admin-btn-ghost">
            Team
          </Link>
          <Link href="/admin/leads" className="admin-btn admin-btn-ghost">
            Leads
          </Link>
          <Link href="/admin/subscribers" className="admin-btn admin-btn-ghost">
            Subscribers
          </Link>
          <Link href="/admin/packages" className="admin-btn admin-btn-ghost">
            Manage Packages
          </Link>
          <Link href="/admin/blogs" className="admin-btn admin-btn-ghost">
            Write Blog
          </Link>
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={runSeed}
            disabled={seeding}
          >
            {seeding ? "Seeding..." : "Seed Database"}
          </button>
        </div>
      </div>
    </AdminShell>
  );
}
