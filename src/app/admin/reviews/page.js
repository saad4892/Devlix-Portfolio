"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminCardSkeleton } from "@/components/admin/AdminSkeleton";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminReviewsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    return adminFetch("/api/admin/reviews")
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this review?")) return;
    await adminFetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <AdminShell
      title="Reviews"
      subtitle="Testimonials shown on the homepage"
      actions={
        <Link href="/admin/reviews/new" className="admin-btn admin-btn-primary">
          <FiPlus size={16} /> Add Review
        </Link>
      }
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      {loading ? (
        <AdminCardSkeleton count={3} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item._id} className="admin-card flex flex-col p-5">
              <p className="flex-1 text-sm leading-relaxed text-[var(--admin-muted)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-[var(--admin-muted)]">{item.role}</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/reviews/${item._id}`}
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
              </div>
            </article>
          ))}
          {!items.length ? (
            <p className="text-sm text-[var(--admin-muted)] md:col-span-2 xl:col-span-3">
              No reviews yet
            </p>
          ) : null}
        </div>
      )}
    </AdminShell>
  );
}
