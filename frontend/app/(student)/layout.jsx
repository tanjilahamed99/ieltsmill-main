"use client";

import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/features/Store";
import { logout } from "@/features/slice/auth/authSlice";
import { UserRoute } from "@/Providers/PrivateRoute";
import DashboardShell from "@/components/Dashboard/DashboardShell";
import LockedPage from "@/components/Dashboard/LockedPage";
import { hasAccess, pageKeyFor } from "@/lib/access";

// One frame for every signed-in student page. The sidebar and header stay
// mounted while students move between pages; only {children} changes.
export default function StudentLayout({ children }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const pathname = usePathname();
  // The dashboard needs no key; every other page needs the admin's permission.
  const key = pageKeyFor(pathname);

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/login");
  };

  return (
    <UserRoute>
      <DashboardShell user={user} onLogout={handleLogout}>
        {hasAccess(user, key) ? children : <LockedPage />}
      </DashboardShell>
    </UserRoute>
  );
}
