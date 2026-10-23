"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import AdminViewLink from "@/components/admin/AdminViewLink";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminPagesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/pages")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this page?")) return;
    await adminFetch(`/api/admin/pages/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <AdminShell
      title="CMS Pages"
      subtitle="Custom pages with selectable sections"
      actions={
        <div className="flex gap-2">
          <Link
            href="/admin/pages/sections"
            className="admin-btn admin-btn-ghost"
          >
            Sections
          </Link>
          <Link href="/admin/pages/new" className="admin-btn admin-btn-primary">
            <FiPlus size={16} /> Add Page
          </Link>
        </div>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <AdminTableSkeleton columns={4} rows={4} />
            ) : (
              <>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="font-medium">{item.title}</td>
                    <td className="text-[var(--admin-muted)]">/{item.slug}</td>
                    <td>
                      <span
                        className={`admin-badge ${
                          item.published ? "admin-badge-ok" : "admin-badge-off"
                        }`}
                      >
                        {item.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <AdminViewLink
                          href={item.slug ? `/${item.slug}` : null}
                        />
                        <Link
                          href={`/admin/pages/${item._id}`}
                          className="admin-btn admin-btn-ghost !px-3"
                          title="Edit"
                        >
                          <FiEdit2 size={14} />
                        </Link>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger !px-3"
                          onClick={() => remove(item._id)}
                          title="Delete"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!items.length ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 text-center text-[var(--admin-muted)]"
                    >
                      No pages yet
                    </td>
                  </tr>
                ) : null}
              </>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
