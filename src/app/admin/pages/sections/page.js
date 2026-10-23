"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";
import { getPageSectionTypeLabel } from "@/lib/pageSections";

export default function AdminPageSectionsPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminFetch("/api/admin/pages/sections");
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
    if (!confirm("Delete this section?")) return;
    try {
      await adminFetch(`/api/admin/pages/sections/${id}`, {
        method: "DELETE",
      });
      toast.success("Section deleted");
      load();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Page Sections"
      subtitle="Reusable blocks you attach to CMS pages (content, portfolio, reviews…)"
      actions={
        <Link
          href="/admin/pages/sections/new"
          className="admin-btn admin-btn-primary"
        >
          <FiPlus size={16} /> Add Section
        </Link>
      }
    >
      {error ? (
        <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p>
      ) : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Shows</th>
              <th>Order</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <AdminTableSkeleton columns={4} rows={5} />
            ) : (
              <>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="font-medium">{item.name}</td>
                    <td className="text-[var(--admin-muted)]">
                      {getPageSectionTypeLabel(item.type)}
                    </td>
                    <td>{item.order ?? "—"}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/pages/sections/${item._id}`}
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
                      No sections yet — defaults will appear after first load.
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
