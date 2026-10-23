"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminCardSkeleton } from "@/components/admin/AdminSkeleton";
import AdminViewLink from "@/components/admin/AdminViewLink";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminPackagesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/packages")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this package?")) return;
    await adminFetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <AdminShell
      title="Packages"
      subtitle="Pricing plans shown on the homepage"
      actions={
        <Link href="/admin/packages/new" className="admin-btn admin-btn-primary">
          <FiPlus size={16} /> Add Package
        </Link>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      {loading ? (
        <AdminCardSkeleton count={3} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item._id} className="admin-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-medium">{item.name}</h3>
                  <p className="mt-1 text-sm text-[var(--admin-muted)]">
                    {item.description}
                  </p>
                </div>
                {item.featured ? (
                  <span className="admin-badge admin-badge-ok">Featured</span>
                ) : null}
              </div>
              <p className="mt-4 text-3xl font-medium text-[var(--admin-primary)]">
                ${item.monthly}
                <span className="text-sm text-[var(--admin-muted)]">/mo</span>
              </p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm text-[var(--admin-muted)]">
                {(item.features || []).map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <div className="mt-5 flex gap-2">
                <AdminViewLink href="/#packages" title="View packages on site" />
                <Link
                  href={`/admin/packages/${item._id}`}
                  className="admin-btn admin-btn-ghost flex-1"
                >
                  <FiEdit2 size={14} /> Edit
                </Link>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger"
                  onClick={() => remove(item._id)}
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </article>
          ))}
          {!items.length ? (
            <p className="text-sm text-[var(--admin-muted)] lg:col-span-3">
              No packages yet
            </p>
          ) : null}
        </div>
      )}
    </AdminShell>
  );
}
