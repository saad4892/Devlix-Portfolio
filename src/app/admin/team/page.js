"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import AdminViewLink from "@/components/admin/AdminViewLink";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminTeamPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/team")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this team member?")) return;
    try {
      await adminFetch(`/api/admin/team/${id}`, { method: "DELETE" });
      toast.success("Member deleted");
      load();
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Team"
      subtitle="Team member profiles — LinkedIn-style detail pages"
      actions={
        <Link href="/admin/team/new" className="admin-btn admin-btn-primary">
          <FiPlus size={16} /> Add Member
        </Link>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Status</th>
              <th>Home</th>
              <th>Order</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <AdminTableSkeleton columns={6} rows={5} />
            ) : (
              <>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white/5">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          ) : null}
                        </div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-[var(--admin-muted)]">
                            {item.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="text-[var(--admin-muted)]">{item.role || "—"}</td>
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
                    <td>{item.order}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <AdminViewLink
                          href={item.slug ? `/team/${item.slug}` : null}
                        />
                        <Link
                          href={`/admin/team/${item._id}`}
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
                      No team members yet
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
