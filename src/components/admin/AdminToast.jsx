"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { FiCheckCircle, FiAlertCircle, FiX } from "react-icons/fi";

const ToastContext = createContext(null);

export function AdminToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const dismiss = useCallback(() => setToast(null), []);

  const show = useCallback((message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const success = useCallback(
    (message = "Saved successfully") => show(message, "success"),
    [show]
  );

  const error = useCallback(
    (message = "Something went wrong") => show(message, "error"),
    [show]
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={{ success, error, dismiss }}>
      {children}
      {toast ? (
        <div
          key={toast.id}
          className={`admin-toast admin-toast-${toast.type}`}
          role="status"
          aria-live="polite"
        >
          <span className="admin-toast-icon" aria-hidden="true">
            {toast.type === "error" ? (
              <FiAlertCircle size={18} />
            ) : (
              <FiCheckCircle size={18} />
            )}
          </span>
          <p className="admin-toast-msg">{toast.message}</p>
          <button
            type="button"
            className="admin-toast-close"
            onClick={dismiss}
            aria-label="Dismiss"
          >
            <FiX size={16} />
          </button>
        </div>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useAdminToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useAdminToast must be used within AdminToastProvider");
  }
  return ctx;
}
