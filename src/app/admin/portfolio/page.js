"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import AdminViewLink from "@/components/admin/AdminViewLink";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminPortfolioPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const itemRes = await adminFetch("/api/admin/portfolio");
      setItems(itemRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const removeProject = async (id) => {
    if (!confirm("Delete this portfolio project?")) return;
    try {
      await adminFetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
      toast.success("Project deleted");
      load();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Portfolio"
      subtitle="Project case studies"
      actions={
        <Link href="/admin/portfolio/new" className="admin-btn admin-btn-primary">
          <FiPlus size={16} /> Add Project
        </Link>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Year</th>
              <th>Status</th>
              <th>Home</th>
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
                    <td className="text-[var(--admin-muted)]">
                      {item.category || "—"}
                    </td>
                    <td>{item.year || "—"}</td>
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
                      {item.featuredOnHome ? (
                        <span className="admin-badge admin-badge-ok">Yes</span>
                      ) : (
                        <span className="text-xs text-[var(--admin-muted)]">—</span>
                      )}
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <AdminViewLink
                          href={item.slug ? `/portfolio/${item.slug}` : null}
                        />
                        <Link
                          href={`/admin/portfolio/${item._id}`}
                          className="admin-btn admin-btn-ghost !px-3"
                          title="Edit"
                        >
                          <FiEdit2 size={14} />
                        </Link>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger !px-3"
                          onClick={() => removeProject(item._id)}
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
                      No projects yet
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
