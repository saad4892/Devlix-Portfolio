"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminPortfolioCategoriesPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminFetch("/api/admin/portfolio/categories");
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await adminFetch(`/api/admin/portfolio/categories/${id}`, {
        method: "DELETE",
      });
      toast.success("Category deleted");
      load();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Portfolio Categories"
      subtitle="Tabs shown on the portfolio filter — All is automatic"
      actions={
        <Link
          href="/admin/portfolio/categories/new"
          className="admin-btn admin-btn-primary"
        >
          <FiPlus size={16} /> Add Category
        </Link>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Order</th>
              <th>Updated</th>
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
                    <td className="font-medium">{item.name}</td>
                    <td>{item.order ?? "—"}</td>
                    <td className="text-[var(--admin-muted)]">
                      {item.updatedAt
                        ? new Date(item.updatedAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/portfolio/categories/${item._id}`}
                          className="admin-btn admin-btn-ghost !px-3"
                        >
                          <FiEdit2 size={14} />
                        </Link>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger !px-3"
                          onClick={() => remove(item._id)}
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
                      No categories yet — add Web Design, SEO, etc.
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
