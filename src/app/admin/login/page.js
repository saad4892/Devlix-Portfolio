"use client";

import Image from "next/image";
import { useState } from "react";
import { adminFetch } from "@/components/admin/adminApi";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await adminFetch("/api/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      // Hard navigate so the wait overlay stays until the panel actually loads
      window.location.assign("/admin");
    } catch (err) {
      setError(err.message || "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#0f1a20] px-4">
      {loading ? (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#0b1216]/92 backdrop-blur-sm"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <span className="admin-login-spinner" aria-hidden="true" />
          <p className="text-sm font-medium tracking-wide text-white/80">
            Opening admin panel…
          </p>
          <p className="text-xs text-white/40">Please wait</p>
        </div>
      ) : null}

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#16232b] p-8 shadow-xl">
        <div className="mb-8 text-center">
          <Image
            src="/images/devlix-logo-white.png"
            alt="Devlix"
            width={140}
            height={40}
            className="mx-auto h-9 w-auto"
          />
          <h1 className="mt-5 text-2xl font-medium text-white">Admin Panel</h1>
          <p className="mt-1 text-sm text-white/55">
            Sign in to manage website content
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4" suppressHydrationWarning>
          <div>
            <label className="mb-1.5 block text-xs font-medium tracking-wide text-white/50 uppercase">
              Email
            </label>
            <input
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-[#36b2cc]"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              disabled={loading}
              suppressHydrationWarning
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium tracking-wide text-white/50 uppercase">
              Password
            </label>
            <input
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-[#36b2cc]"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              disabled={loading}
              suppressHydrationWarning
            />
          </div>

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#36b2cc] px-4 py-3 text-sm font-medium text-[#062028] transition hover:brightness-105 disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="admin-login-spinner admin-login-spinner--sm" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
