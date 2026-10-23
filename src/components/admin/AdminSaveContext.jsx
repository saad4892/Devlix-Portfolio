"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";

const AdminSaveContext = createContext(null);

export function AdminSaveProvider({ children }) {
  const saveRef = useRef(null);

  const registerSave = useCallback((fn) => {
    saveRef.current = fn;
    return () => {
      if (saveRef.current === fn) saveRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const save = saveRef.current;
      if (!save) return;

      const key = e.key;
      const isCtrlS =
        (e.ctrlKey || e.metaKey) && key.toLowerCase() === "s" && !e.altKey;
      if (isCtrlS) {
        e.preventDefault();
        save();
        return;
      }

      if (key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      const el = e.target;
      if (!(el instanceof HTMLElement)) return;
      if (el.isContentEditable) return;
      if (el.closest?.(".ck-editor, .ck-content, [contenteditable='true']")) {
        return;
      }
      const tag = el.tagName;
      if (tag === "TEXTAREA" || tag === "BUTTON" || tag === "A") return;
      if (tag !== "INPUT" && tag !== "SELECT") return;
      if (el.getAttribute("type") === "checkbox" || el.type === "file") return;

      e.preventDefault();
      save();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AdminSaveContext.Provider value={registerSave}>
      {children}
    </AdminSaveContext.Provider>
  );
}

/** Register the page save handler for Ctrl+S / Enter hotkeys. */
export function useAdminSaveHotkey(onSave, enabled = true) {
  const registerSave = useContext(AdminSaveContext);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  useEffect(() => {
    if (!enabled || !registerSave) return undefined;
    return registerSave(() => onSaveRef.current?.());
  }, [registerSave, enabled]);
}
