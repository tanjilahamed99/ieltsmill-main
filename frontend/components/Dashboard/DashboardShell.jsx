"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  PenLine,
  BookA,
  Languages,
  NotebookPen,
  Search,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Lock,
  ClipboardCheck,
} from "lucide-react";
import { hasAccess } from "@/lib/access";

// Sidebar entries. `divider` draws a thin line between groups.
// An entry with an `access` key is locked until the admin opens that page
// for the student (admins are never locked). The dashboard has no key.
export const STUDENT_NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/full-test", label: "Full Test", icon: ClipboardCheck, access: "full-test" },
  { divider: true },
  { href: "/reading", label: "Reading", icon: BookOpen, access: "reading" },
  { href: "/writing", label: "Writing", icon: PenLine, access: "writing" },
  { href: "/vocabulary", label: "Vocabulary", icon: BookA, access: "vocabulary" },
  { href: "/grammar", label: "Grammar", icon: Languages, access: "grammar" },
  { href: "/article", label: "Article", icon: NotebookPen, access: "article" },
];

function isActive(item, pathname) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

function greetingFor(date) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function Logo({ small, href, subtitle }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 min-w-0">
      <span
        className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-white font-bold text-sm"
        style={{ background: "linear-gradient(135deg,#EF4444,#F97316)" }}>
        I
      </span>
      {!small && (
        <span className="min-w-0">
          <span className="block font-bold text-slate-900 text-lg tracking-tight truncate leading-tight">
            IELTS-MILL
          </span>
          {subtitle && (
            <span className="block text-xs text-slate-500 leading-tight">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

function Avatar({ user, size = 36 }) {
  return (
    <span
      className="shrink-0 rounded-full flex items-center justify-center text-white font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: "linear-gradient(135deg,#EF4444,#F97316)",
      }}>
      {user?.name?.[0]?.toUpperCase() || "U"}
    </span>
  );
}

function NavList({ nav, collapsed, pathname, onNavigate, user }) {
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
      {nav.map((item, i) => {
        if (item.divider) {
          return <div key={`d${i}`} className="my-2 border-t border-slate-100" />;
        }
        const Icon = item.icon;
        const active = isActive(item, pathname);
        const locked = item.access && !hasAccess(user, item.access);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={
              locked
                ? `${item.label} (locked)`
                : collapsed
                  ? item.label
                  : undefined
            }
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-red-50 text-red-600"
                : locked
                  ? "text-slate-400 hover:bg-slate-50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            } ${collapsed ? "justify-center" : ""}`}>
            <Icon className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span className="truncate flex-1">{item.label}</span>}
            {locked && (
              <Lock
                aria-label="Locked"
                className="w-3.5 h-3.5 shrink-0 text-slate-400"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function UserChip({ user, collapsed, onLogout }) {
  return (
    <div className="border-t border-slate-100 p-3">
      <div
        className={`flex items-center gap-3 rounded-xl p-2 ${
          collapsed ? "justify-center" : ""
        }`}>
        <Avatar user={user} />
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-slate-800 truncate">
              {user?.name || "Student"}
            </p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={onLogout}
            title="Log out"
            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
      {collapsed && (
        <button
          onClick={onLogout}
          title="Log out"
          className="mt-1 w-full flex justify-center p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
          <LogOut className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Dashboard frame: sidebar, greeting header with page search, content area.
 *
 * Props
 *  - user:     the logged-in user (name, email)
 *  - onLogout: called when the person presses Log out
 */
export default function DashboardShell({
  user,
  onLogout,
  children,
  nav = STUDENT_NAV,
  homeHref = "/dashboard",
  subtitle,
}) {
  const LINKS = nav.filter((n) => !n.divider);
  const titleFor = (path) => {
    const hit = LINKS.find((l) => isActive(l, path));
    return hit ? hit.label : "";
  };
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(null); // null until mounted, avoids a server/browser time mismatch
  const [query, setQuery] = useState("");

  useEffect(() => {
    // The first tick runs right after mount; later ticks refresh every 30 s.
    const first = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    // Restore the saved sidebar state after mount (not readable on the server).
    const t = setTimeout(() => {
      try {
        setCollapsed(localStorage.getItem("sidebar-collapsed") === "1");
      } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem("sidebar-collapsed", c ? "0" : "1");
      } catch {}
      return !c;
    });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return LINKS.filter((l) => l.label.toLowerCase().includes(q));
  }, [query]);

  const go = (href) => {
    setQuery("");
    router.push(href);
  };

  const firstName = user?.name?.split(" ")[0] || "Student";
  const dateText = now
    ? `${now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })} · ${now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      })}`
    : " ";

  return (
    <div
      className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex fixed inset-y-0 left-0 z-30 flex-col bg-white border-r border-slate-100 transition-[width] duration-200 ${
          collapsed ? "w-[76px]" : "w-64"
        }`}>
        <div
          className={`h-16 flex items-center px-4 ${
            collapsed ? "justify-center" : "justify-between"
          }`}>
          <Logo small={collapsed} href={homeHref} subtitle={subtitle} />
          {!collapsed && (
            <button
              onClick={toggleCollapsed}
              aria-label="Collapse sidebar"
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700">
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button
            onClick={toggleCollapsed}
            aria-label="Expand sidebar"
            className="mx-auto mb-1 p-2 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700">
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}
        <NavList nav={nav} collapsed={collapsed} pathname={pathname} user={user} />
        <UserChip user={user} collapsed={collapsed} onLogout={onLogout} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85%] bg-white flex flex-col shadow-xl">
            <div className="h-16 flex items-center justify-between px-4">
              <Logo href={homeHref} subtitle={subtitle} />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-50">
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavList
              nav={nav}
              collapsed={false}
              pathname={pathname}
              user={user}
              onNavigate={() => setMobileOpen(false)}
            />
            <UserChip user={user} collapsed={false} onLogout={onLogout} />
          </aside>
        </div>
      )}

      {/* Main column */}
      <div
        className={`transition-[padding] duration-200 ${
          collapsed ? "lg:pl-[76px]" : "lg:pl-64"
        }`}>
        <header className="sticky top-0 z-20 bg-slate-50/85 backdrop-blur border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-500 hover:bg-white">
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0 flex-1">
              {pathname === homeHref ? (
                <>
                  <h1 className="text-lg sm:text-xl font-semibold text-slate-900 leading-tight truncate">
                    <span className="text-slate-500 font-normal">
                      {now ? greetingFor(now) : "Welcome"},
                    </span>{" "}
                    {firstName}
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">{dateText}</p>
                </>
              ) : (
                <h1 className="text-lg sm:text-xl font-semibold text-slate-900 leading-tight truncate">
                  {titleFor(pathname)}
                </h1>
              )}
            </div>

            <div className="relative hidden sm:block w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) go(results[0].href);
                  if (e.key === "Escape") setQuery("");
                }}
                placeholder="Find a page..."
                className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-200"
              />
              {query.trim() && (
                <div className="absolute right-0 left-0 top-full mt-2 rounded-2xl border border-slate-100 bg-white shadow-lg overflow-hidden">
                  {results.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-slate-400">No page found</p>
                  ) : (
                    results.map((r) => {
                      const Icon = r.icon;
                      return (
                        <button
                          key={r.href}
                          onClick={() => go(r.href)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 text-left">
                          <Icon className="w-4 h-4 text-slate-400" />
                          {r.label}
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            <button
              onClick={onLogout}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 hover:text-red-500 hover:border-red-200 transition-colors">
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}