// Pages an admin can open for a student. Keep in sync with
// backend/src/config/access.js. The dashboard is always open for approved students.
export const PAGE_ACCESS = [
  { key: "full-test", label: "Full mock tests", href: "/full-test" },
  { key: "reading", label: "Reading guide", href: "/reading" },
  { key: "writing", label: "Writing guide", href: "/writing" },
  { key: "vocabulary", label: "Vocabulary", href: "/vocabulary" },
  { key: "grammar", label: "Grammar", href: "/grammar" },
  { key: "article", label: "Article", href: "/article" },
];

export const isRejected = (user) =>
  user?.status === "rejected" || user?.status === "reject";

// Which page key a path needs, or null when the path needs none.
export function pageKeyFor(pathname = "") {
  const hit = PAGE_ACCESS.find(
    (p) => pathname === p.href || pathname.startsWith(p.href + "/"),
  );
  return hit ? hit.key : null;
}

// Admins can open everything. Students need approval plus the page key.
// A page with no key (the dashboard) only needs approval.
export function hasAccess(user, key) {
  if (!user) return false;
  if (user.role === "admin") return true;
  if (user.status !== "approved") return false;
  if (!key) return true;
  return (user.permissions || []).includes(key);
}
