"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  FiBell,
  FiBox,
  FiBriefcase,
  FiChevronDown,
  FiFileText,
  FiGrid,
  FiHome,
  FiLayers,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiStar,
  FiImage,
  FiInbox,
  FiMail,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { adminFetch } from "@/components/admin/adminApi";
import { HOME_SECTIONS } from "@/lib/adminNav";

const NAV = [
  { id: "dashboard", href: "/admin", label: "Dashboard", icon: FiGrid, exact: true },
  {
    id: "home",
    href: "/admin/home",
    label: "Home",
    icon: FiHome,
    children: HOME_SECTIONS.map((s) => ({
      label: s.label,
      href: `/admin/home?section=${s.key}`,
      section: s.key,
    })),
  },
  {
    id: "services",
    href: "/admin/services",
    label: "Services",
    icon: FiBriefcase,
    children: [
      { label: "All Services", href: "/admin/services" },
      { label: "Add Service", href: "/admin/services/new" },
    ],
  },
  {
    id: "portfolio",
    href: "/admin/portfolio",
    label: "Portfolio",
    icon: FiImage,
    children: [
      { label: "All Projects", href: "/admin/portfolio", match: "portfolio-list" },
      { label: "Add Project", href: "/admin/portfolio/new", match: "portfolio-new" },
      { label: "All Categories", href: "/admin/portfolio/categories", match: "categories-list" },
      { label: "Add Category", href: "/admin/portfolio/categories/new", match: "categories-new" },
    ],
  },
  {
    id: "team",
    href: "/admin/team",
    label: "Team",
    icon: FiUsers,
    children: [
      { label: "All Members", href: "/admin/team" },
      { label: "Add Member", href: "/admin/team/new" },
    ],
  },
  {
    id: "packages",
    href: "/admin/packages",
    label: "Packages",
    icon: FiBox,
    children: [
      { label: "All Packages", href: "/admin/packages", match: "packages-list" },
      { label: "Add Package", href: "/admin/packages/new", match: "packages-new" },
    ],
  },
  {
    id: "blogs",
    href: "/admin/blogs",
    label: "Blogs",
    icon: FiFileText,
    children: [
      { label: "All Blogs", href: "/admin/blogs", match: "blogs-list" },
      { label: "Add Blog", href: "/admin/blogs/new", match: "blogs-new" },
    ],
  },
  {
    id: "reviews",
    href: "/admin/reviews",
    label: "Reviews",
    icon: FiStar,
    children: [
      { label: "All Reviews", href: "/admin/reviews", match: "reviews-list" },
      { label: "Add Review", href: "/admin/reviews/new", match: "reviews-new" },
    ],
  },
  { id: "leads", href: "/admin/leads", label: "Leads", icon: FiInbox },
  {
    id: "subscribers",
    href: "/admin/subscribers",
    label: "Subscribers",
    icon: FiMail,
  },
  {
    id: "pages",
    href: "/admin/pages",
    label: "Pages",
    icon: FiLayers,
    children: [
      { label: "All Pages", href: "/admin/pages", match: "pages-list" },
      { label: "Add Page", href: "/admin/pages/new", match: "pages-new" },
      { label: "Sections", href: "/admin/pages/sections", match: "pages-sections" },
      {
        label: "Add Section",
        href: "/admin/pages/sections/new",
        match: "pages-sections-new",
      },
    ],
  },
  { id: "settings", href: "/admin/settings", label: "Settings", icon: FiSettings },
];

function isItemActive(item, pathname) {
  if (item.exact) return pathname === item.href;
  if (item.id === "home") return pathname.startsWith("/admin/home");
  if (item.id === "services") {
    return pathname === "/admin/services" || pathname.startsWith("/admin/services/");
  }
  if (item.id === "portfolio") {
    return pathname === "/admin/portfolio" || pathname.startsWith("/admin/portfolio/");
  }
  if (item.id === "team") {
    return pathname === "/admin/team" || pathname.startsWith("/admin/team/");
  }
  if (item.id === "packages") {
    return pathname === "/admin/packages" || pathname.startsWith("/admin/packages/");
  }
  if (item.id === "blogs") {
    return pathname === "/admin/blogs" || pathname.startsWith("/admin/blogs/");
  }
  if (item.id === "reviews") {
    return pathname === "/admin/reviews" || pathname.startsWith("/admin/reviews/");
  }
  if (item.id === "pages") {
    return pathname === "/admin/pages" || pathname.startsWith("/admin/pages/");
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function isChildActive(child, pathname, section) {
  if (child.section) {
    return pathname.startsWith("/admin/home") && (section || "hero") === child.section;
  }
  if (child.match === "portfolio-list") {
    return (
      pathname === "/admin/portfolio" ||
      (pathname.startsWith("/admin/portfolio/") &&
        !pathname.startsWith("/admin/portfolio/categories") &&
        pathname !== "/admin/portfolio/new")
    );
  }
  if (child.match === "portfolio-new") return pathname === "/admin/portfolio/new";
  if (child.match === "categories-list") {
    return (
      pathname === "/admin/portfolio/categories" ||
      (pathname.startsWith("/admin/portfolio/categories/") &&
        pathname !== "/admin/portfolio/categories/new")
    );
  }
  if (child.match === "categories-new") {
    return pathname === "/admin/portfolio/categories/new";
  }
  if (child.href === "/admin/services/new") return pathname === "/admin/services/new";
  if (child.href === "/admin/team/new") return pathname === "/admin/team/new";
  if (child.href === "/admin/services") {
    return pathname === "/admin/services" ||
      (pathname.startsWith("/admin/services/") && pathname !== "/admin/services/new");
  }
  if (child.match === "packages-list") {
    return (
      pathname === "/admin/packages" ||
      (pathname.startsWith("/admin/packages/") && pathname !== "/admin/packages/new")
    );
  }
  if (child.match === "packages-new") return pathname === "/admin/packages/new";
  if (child.match === "blogs-list") {
    return (
      pathname === "/admin/blogs" ||
      (pathname.startsWith("/admin/blogs/") && pathname !== "/admin/blogs/new")
    );
  }
  if (child.match === "blogs-new") return pathname === "/admin/blogs/new";
  if (child.match === "reviews-list") {
    return (
      pathname === "/admin/reviews" ||
      (pathname.startsWith("/admin/reviews/") && pathname !== "/admin/reviews/new")
    );
  }
  if (child.match === "reviews-new") return pathname === "/admin/reviews/new";
  if (child.match === "pages-list") {
    return (
      pathname === "/admin/pages" ||
      (pathname.startsWith("/admin/pages/") &&
        pathname !== "/admin/pages/new" &&
        !pathname.startsWith("/admin/pages/sections"))
    );
  }
  if (child.match === "pages-new") return pathname === "/admin/pages/new";
  if (child.match === "pages-sections") {
    return (
      pathname === "/admin/pages/sections" ||
      (pathname.startsWith("/admin/pages/sections/") &&
        pathname !== "/admin/pages/sections/new")
    );
  }
  if (child.match === "pages-sections-new") {
    return pathname === "/admin/pages/sections/new";
  }
  return pathname === child.href;
}

function AdminShellInner({ children, title, subtitle, actions }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const section = searchParams.get("section") || "hero";

  const [openMenus, setOpenMenus] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const next = {};
    for (const item of NAV) {
      if (item.children && isItemActive(item, pathname)) {
        next[item.id] = true;
      }
    }
    setOpenMenus((prev) => ({ ...prev, ...next }));
  }, [pathname, section]);

  const logout = async () => {
    try {
      await adminFetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      /* ignore */
    }
    router.push("/admin/login");
    router.refresh();
  };

  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="admin-shell admin-layout">
      {sidebarOpen ? (
        <button
          type="button"
          className="admin-backdrop lg:hidden"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        className={`admin-sidebar ${sidebarOpen ? "is-open" : ""}`}
      >
        <div className="admin-sidebar-top">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-brand"
            title="View site"
          >
            <Image
              src="/images/devlix-logo-white.png"
              alt="Devlix — View site"
              width={130}
              height={36}
              className="h-8 w-auto"
              priority
            />
          </Link>
        </div>

        <nav className="admin-nav">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isItemActive(item, pathname);
            const hasChildren = Boolean(item.children?.length);
            const opened = !!openMenus[item.id];

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`admin-nav-item ${active ? "is-active" : ""}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            }

            return (
              <div key={item.id} className="admin-nav-group">
                <button
                  type="button"
                  className={`admin-nav-item w-full ${active ? "is-active" : ""}`}
                  onClick={() => toggleMenu(item.id)}
                  aria-expanded={opened}
                >
                  <Icon size={18} />
                  <span className="flex-1 text-left">{item.label}</span>
                  <FiChevronDown
                    size={16}
                    className={`admin-chevron ${opened ? "is-open" : ""}`}
                  />
                </button>

                {opened ? (
                  <div className="admin-nav-children">
                    {item.children.map((child) => {
                      const childActive = isChildActive(child, pathname, section);
                      return (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          className={`admin-nav-child ${childActive ? "is-active" : ""}`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <button type="button" className="admin-logout" onClick={logout}>
          <FiLogOut size={17} />
          Logout
        </button>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <button
            type="button"
            className="admin-icon-btn"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            {sidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>

          <div className="admin-header-right">
            {actions}
            <button type="button" className="admin-icon-btn relative" aria-label="Notifications">
              <FiBell size={17} />
              <span className="admin-bell-dot" />
            </button>
            <div className="admin-profile">
              <span className="admin-profile-avatar">A</span>
              <span className="admin-profile-name">Admin User</span>
              <FiChevronDown size={14} className="opacity-60" />
            </div>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-page-head">
            <div>
              <h1 className="admin-page-title">{title}</h1>
              {subtitle ? <p className="admin-page-sub">{subtitle}</p> : null}
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function AdminShell(props) {
  return (
    <Suspense
      fallback={
        <div className="admin-shell flex min-h-screen items-center justify-center text-sm text-[var(--admin-muted)]">
          Loading admin...
        </div>
      }
    >
      <AdminShellInner {...props} />
    </Suspense>
  );
}
