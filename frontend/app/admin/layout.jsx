"use client";

import { useRouter } from "next/navigation";
import { LayoutDashboard, ClipboardList, Users, NotebookPen, PenLine, Trophy, BookOpenCheck, FileEdit } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/features/Store";
import { logout } from "@/features/slice/auth/authSlice";
import { AdminRoute } from "@/Providers/PrivateRoute";
import DashboardShell from "@/components/Dashboard/DashboardShell";

// Same frame as the student dashboard, with the admin menu.
const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { divider: true },
  { href: "/admin/tests", label: "Tests", icon: ClipboardList },
  { href: "/admin/reading-practice", label: "Reading Practice", icon: BookOpenCheck },
  { href: "/admin/writing-tasks", label: "Writing Tasks (Part 2)", icon: FileEdit },
  { href: "/admin/writing", label: "Writing Submissions", icon: PenLine },
  { href: "/admin/full-tests", label: "Full Test Submissions", icon: Trophy },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/article", label: "Article", icon: NotebookPen },
];

export default function AdminLayout({ children }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/login");
  };

  return (
    <AdminRoute>
      <DashboardShell
        user={user}
        onLogout={handleLogout}
        nav={ADMIN_NAV}
        homeHref="/admin"
        subtitle="Admin">
        {children}
      </DashboardShell>
    </AdminRoute>
  );
}