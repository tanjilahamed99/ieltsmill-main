"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { myData } from "../action/auth";
import { useAppDispatch } from "../features/Store";
import { logout, setCredentials } from "../features/slice/auth/authSlice";
import { isRejected } from "../lib/access";
import RejectedModal from "../components/Shared/RejectedModal";

const Spinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
  </div>
);

/**
 * One guard for every signed-in area.
 *
 * It asks the server who the person is (on load and on every page change, so
 * an approval, a new page or a rejection shows up without logging in again):
 *  - not signed in            -> /login
 *  - pending                  -> / (the home page shows the waiting notice)
 *  - rejected                 -> blocking "rejected" modal, then sign out
 *  - wrong role               -> their own area (/admin or /dashboard)
 * Page keys are checked inside the layout (see PageAccessGate).
 */
const PrivateRoute = ({ children, allowedRoles }) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const [state, setState] = useState("loading"); // loading | ok | rejected | leaving
  // A string, so a new array on every render does not re-run the check.
  const roles = allowedRoles.join(",");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      let user;
      try {
        const { data } = await myData();
        user = data;
      } catch {
        // A 401 is handled by the axios interceptor. Anything else: sign in again.
        if (!cancelled) {
          setState("leaving");
          router.replace("/login");
        }
        return;
      }
      if (cancelled) return;

      dispatch(setCredentials(user));

      if (isRejected(user.status)) return setState("rejected");

      if (user.role !== "admin" && user.status !== "approved") {
        setState("leaving");
        return router.replace("/");
      }

      if (!roles.split(",").includes(user.role || "user")) {
        setState("leaving");
        return router.replace(user.role === "admin" ? "/admin" : "/dashboard");
      }

      setState("ok");
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname, roles, router, dispatch]);

  const closeRejected = () => {
    dispatch(logout());
    router.replace("/login");
  };

  if (state === "rejected") {
    return <RejectedModal onClose={closeRejected} />;
  }

  // Keep the page mounted while a background re-check runs on page change.
  if (state === "loading" || state === "leaving") return <Spinner />;

  return <>{children}</>;
};

export const AdminRoute = ({ children }) => (
  <PrivateRoute allowedRoles={["admin"]}>{children}</PrivateRoute>
);

// "admin" is not allowed here: an admin opening /dashboard goes to /admin.
export const UserRoute = ({ children }) => (
  <PrivateRoute allowedRoles={["user"]}>{children}</PrivateRoute>
);

export default PrivateRoute;
