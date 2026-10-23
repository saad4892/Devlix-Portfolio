"use client";

import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/admin/AdminShell";
import { AdminCardSkeleton } from "@/components/admin/AdminSkeleton";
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

export default function AdminLeadsPage() {
  const toast = useAdminToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);

  const load = () => {
    setLoading(true);
    const q = filter === "all" ? "" : `?type=${filter}`;
    return adminFetch(`/api/admin/leads${q}`)
      .then((res) => setItems(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [filter]);

  const markRead = async (id) => {
    try {
      await adminFetch(`/api/admin/leads/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: "read" }),
      });
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this lead?")) return;
    try {
      await adminFetch(`/api/admin/leads/${id}`, { method: "DELETE" });
      toast.success("Lead deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <AdminShell
      title="Leads"
      subtitle="Contact form & estimate requests from the website"
    >
      {error ? <p className="mb-3 text-sm text-[var(--admin-danger)]">{error}</p> : null}

      <div className="mb-4 flex flex-wrap gap-2">
        {[
          { key: "all", label: "All" },
          { key: "contact", label: "Contact" },
          { key: "estimate", label: "Estimate" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`admin-btn !py-1.5 !px-3 text-xs ${
              filter === tab.key ? "admin-btn-primary" : "admin-btn-ghost"
            }`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {!loading &&
          items.map((item) => {
          const open = openId === item._id;
          return (
            <article
              key={item._id}
              className="admin-card overflow-hidden"
            >
              <button
                type="button"
                className="flex w-full items-start justify-between gap-3 p-4 text-left"
                onClick={() => {
                  setOpenId(open ? null : item._id);
                  if (item.status === "new") markRead(item._id);
                }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`admin-badge ${
                        item.type === "estimate"
                          ? "admin-badge-ok"
                          : "admin-badge-off"
                      }`}
                    >
                      {item.type}
                    </span>
                    {item.status === "new" ? (
                      <span className="admin-badge admin-badge-ok">New</span>
                    ) : null}
                    <p className="font-medium text-[var(--admin-text)]">
                      {item.name || "—"}
                    </p>
                  </div>
                  <p className="mt-1 truncate text-sm text-[var(--admin-muted)]">
                    {item.email}
                    {item.subject ? ` · ${item.subject}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-[var(--admin-muted)]">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-[var(--admin-muted)]">
                  {open ? "Hide" : "View"}
                </span>
              </button>

              {open ? (
                <div className="border-t border-white/5 px-4 pb-4 pt-3 text-sm">
                  {item.phone ? (
                    <p className="text-[var(--admin-muted)]">
                      Phone:{" "}
                      <span className="text-[var(--admin-text)]">{item.phone}</span>
                    </p>
                  ) : null}
                  {item.budget ? (
                    <p className="mt-1 text-[var(--admin-muted)]">
                      Budget:{" "}
                      <span className="text-[var(--admin-text)]">{item.budget}</span>
                    </p>
                  ) : null}
                  {item.services?.length ? (
                    <p className="mt-1 text-[var(--admin-muted)]">
                      Services:{" "}
                      <span className="text-[var(--admin-text)]">
                        {item.services.join(", ")}
                      </span>
                    </p>
                  ) : null}
                  {item.message ? (
                    <p className="mt-3 whitespace-pre-wrap text-[var(--admin-text)]">
                      {item.message}
                    </p>
                  ) : (
                    <p className="mt-3 text-[var(--admin-muted)]">No message</p>
                  )}
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger !px-3"
                      onClick={() => remove(item._id)}
                    >
                      <FiTrash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}

        {loading ? <AdminCardSkeleton count={3} /> : null}

        {!loading && !items.length ? (
          <div className="admin-card px-4 py-10 text-center text-sm text-[var(--admin-muted)]">
            No leads yet — they appear here when someone submits a form on the site.
          </div>
        ) : null}
      </div>
    </AdminShell>
  );
}
