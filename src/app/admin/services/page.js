"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import AdminViewLink from "@/components/admin/AdminViewLink";
import ServiceQuickSettings from "@/components/admin/ServiceQuickSettings";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminServicesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/services")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const patchItem = (updated) => {
    if (!updated?._id) {
      load();
      return;
    }
    setItems((prev) =>
      prev.map((row) => (row._id === updated._id ? { ...row, ...updated } : row))
    );
  };

  const remove = async (id) => {
    if (!confirm("Delete this service?")) return;
    try {
      await adminFetch(`/api/admin/services/${id}`, { method: "DELETE" });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminShell
      title="Services"
      subtitle="Manage service cards and detail pages"
      actions={
        <Link href="/admin/services/new" className="admin-btn admin-btn-primary">
          <FiPlus size={16} /> Add Service
        </Link>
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
              <th>Home</th>
              <th>Order</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <AdminTableSkeleton columns={6} rows={6} />
            ) : (
              <>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="font-medium">{item.title}</td>
                    <td className="text-[var(--admin-muted)]">{item.slug}</td>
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
                      {item.homeFeatured ? (
                        <span className="admin-badge admin-badge-ok">
                          Featured{item.homeHighlight ? " ★" : ""}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--admin-muted)]">—</span>
                      )}
                    </td>
                    <td>{item.order}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <ServiceQuickSettings item={item} onUpdated={patchItem} />
                        <AdminViewLink
                          href={item.slug ? `/services/${item.slug}` : null}
                        />
                        <Link
                          href={`/admin/services/${item._id}`}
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
                      colSpan={6}
                      className="py-8 text-center text-[var(--admin-muted)]"
                    >
                      No services yet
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
