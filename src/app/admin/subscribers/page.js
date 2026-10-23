"use client";

import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminTableSkeleton } from "@/components/admin/AdminSkeleton";
import { useAdminToast } from "@/components/admin/AdminToast";
import { adminFetch } from "@/components/admin/adminApi";

function formatDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString();
  } catch {
    return "—";
  }
}

export default function AdminSubscribersPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/subscribers")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Remove this subscriber?")) return;
    try {
      await adminFetch(`/api/admin/subscribers/${id}`, { method: "DELETE" });
      toast.success("Subscriber removed");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Subscribers"
      subtitle="Newsletter emails submitted from the website"
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Subscribed</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <AdminTableSkeleton columns={3} rows={5} />
            ) : (
              <>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td className="font-medium">{item.email}</td>
                    <td className="text-[var(--admin-muted)]">
                      {formatDate(item.createdAt)}
                    </td>
                    <td>
                      <div className="flex justify-end">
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
                      colSpan={3}
                      className="py-8 text-center text-[var(--admin-muted)]"
                    >
                      No subscribers yet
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
