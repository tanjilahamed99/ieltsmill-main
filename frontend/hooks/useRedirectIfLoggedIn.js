"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { myData } from "@/action/auth";
import { useAppDispatch } from "@/features/Store";
import { setCredentials } from "@/features/slice/auth/authSlice";

/**
 * Reads the saved login (token + user) from the browser.
 * Returns null when nobody is signed in.
 */
export function getStoredSession() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;
    const raw = localStorage.getItem("user");
    return { token, user: raw ? JSON.parse(raw) : null };
  } catch {
    return null;
  }
}

/**
 * Where a signed-in person belongs: admins go to /admin, everyone else to /dashboard.
 */
export function homeFor(user) {
  return user?.role === "admin" ? "/admin" : "/dashboard";
}

// Admins and approved students belong in their dashboard. Pending and
// rejected accounts do not, so they can still see the public pages.
export function canEnterDashboard(user) {
  return user?.role === "admin" || user?.status === "approved";
}

/**
 * Use on public pages (home, login). If the visitor is signed in and may use
 * the dashboard, send them straight there.
 *
 * A pending visitor stays on the page. Their saved status can be out of date
 * (the admin may have approved them since), so the first time we ask the
 * server; if they are now approved they are sent to the dashboard.
 *
 * Returns `checking`: true until we know whether to redirect, so the page
 * can show a loader instead of flashing the public content.
 *
 * An expired token is handled elsewhere: the first API call returns 401,
 * the axios interceptor clears the login and sends the person to /login,
 * where this hook finds no token and shows the form.
 */
export function useRedirectIfLoggedIn() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [refreshed, setRefreshed] = useState(false);

  // "unknown" on the server and during hydration, then "in" or "out".
  const state = useSyncExternalStore(
    subscribe,
    () => (getStoredSession() ? "in" : "out"),
    () => "unknown",
  );

  useEffect(() => {
    if (state !== "in") return;
    const stored = getStoredSession()?.user;

    if (canEnterDashboard(stored)) {
      router.replace(homeFor(stored));
      return;
    }

    // Pending or rejected on this device: check the server's current status.
    let cancelled = false;
    myData()
      .then(({ data }) => {
        if (cancelled) return;
        dispatch(setCredentials(data));
        if (canEnterDashboard(data)) router.replace(homeFor(data));
        else setRefreshed(true);
      })
      .catch(() => !cancelled && setRefreshed(true));
    return () => {
      cancelled = true;
    };
  }, [state, router, dispatch]);

  if (state === "in") return !refreshed;
  return state !== "out";
}

function subscribe(callback) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}
