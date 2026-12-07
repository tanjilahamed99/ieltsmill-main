"use client";

import {
  adminDeleteUser,
  adminGetAllUserData,
  adminUpdateUserPermissions,
  adminUpdateUserStatus,
} from "../../../action/admin";
import { PAGE_ACCESS } from "../../../lib/access";
import { useState, useEffect } from "react";

// ─── Helpers ────────────────────────────────────────────────────────────────
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const STATUS_CONFIG = {
  pending: {
    bg: "#fef9c3",
    color: "#854d0e",
    dot: "#eab308",
    label: "Pending",
  },
  approved: {
    bg: "#dcfce7",
    color: "#166534",
    dot: "#22c55e",
    label: "Approved",
  },
  rejected: {
    bg: "#fee2e2",
    color: "#991b1b",
    dot: "#ef4444",
    label: "Rejected",
  },
};

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg,#6366f1,#8b5cf6)",
  "linear-gradient(135deg,#0ea5e9,#3b82f6)",
  "linear-gradient(135deg,#10b981,#059669)",
  "linear-gradient(135deg,#f59e0b,#f97316)",
  "linear-gradient(135deg,#ef4444,#ec4899)",
];

function avatarGradient(id) {
  return AVATAR_GRADIENTS[id.charCodeAt(0) % AVATAR_GRADIENTS.length];
}

// ─── Confirm Dialog ──────────────────────────────────────────────────────────
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  confirmColor = "#ef4444",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}>
      <div
        className="bg-white rounded-2xl p-6 shadow-2xl max-w-sm w-full"
        style={{ border: "1px solid #e5e7eb" }}>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto"
          style={{ background: `${confirmColor}18` }}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke={confirmColor}
            strokeWidth={2}
            className="w-6 h-6">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>
        <h3 className="font-bold text-slate-900 text-center text-base mb-1">
          {title}
        </h3>
        <p className="text-sm text-slate-500 text-center mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-600 transition-all hover:bg-slate-100"
            style={{ border: "1px solid #e5e7eb" }}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all"
            style={{ background: confirmColor }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Access Modal ────────────────────────────────────────────────────────────
// Pick the pages a student may open. In "approve" mode the same choice is
// saved together with the approval.
function AccessModal({ user, mode, onSave, onClose }) {
  const [selected, setSelected] = useState(user.permissions || []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const approving = mode === "approve";

  const toggle = (key) =>
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  const allOn = selected.length === PAGE_ACCESS.length;

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      await onSave(selected);
    } catch (e) {
      setError(e.response?.data?.message || "Could not save. Try again.");
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-title"
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && !saving && onClose()}>
      <div
        className="bg-white rounded-2xl p-6 shadow-2xl max-w-md w-full"
        style={{ border: "1px solid #e5e7eb" }}>
        <h3 id="access-title" className="font-bold text-slate-900 text-base">
          {approving ? "Approve and give access" : "Page access"}
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Choose the pages <span className="font-semibold">{user.name}</span> can
          open. The dashboard is always open once approved.
          {!approving && user.status !== "approved" && (
            <> Access starts after you approve this user.</>
          )}
        </p>

        <div className="flex justify-end mt-4 mb-2">
          <button
            type="button"
            onClick={() =>
              setSelected(allOn ? [] : PAGE_ACCESS.map((p) => p.key))
            }
            className="text-xs font-bold text-indigo-600 hover:underline">
            {allOn ? "Clear all" : "Select all"}
          </button>
        </div>

        <div className="space-y-1.5">
          {PAGE_ACCESS.map((p) => (
            <label
              key={p.key}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-pointer hover:bg-slate-50"
              style={{ border: "1px solid #e5e7eb" }}>
              <input
                type="checkbox"
                checked={selected.includes(p.key)}
                onChange={() => toggle(p.key)}
                className="w-4 h-4 accent-indigo-600"
              />
              <span className="text-sm font-semibold text-slate-700 flex-1">
                {p.label}
              </span>
              <span className="text-xs text-slate-400">{p.href}</span>
            </label>
          ))}
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
            style={{ border: "1px solid #e5e7eb" }}>
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white disabled:opacity-60"
            style={{ background: approving ? "#22c55e" : "#4f46e5" }}>
            {saving ? "Saving…" : approving ? "Approve" : "Save access"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── User Row ────────────────────────────────────────────────────────────────
function UserRow({ user, onApprove, onReject, onDelete, onAccess }) {
  const sc = STATUS_CONFIG[user.status] || STATUS_CONFIG.pending;

  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors group">
      {/* User */}
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm"
            style={{ background: avatarGradient(user._id) }}>
            {getInitials(user.name)}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 leading-tight">
              {user.name}
            </p>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="py-3.5 px-4">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: sc.bg, color: sc.color }}>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: sc.dot }}
          />
          {sc.label}
        </span>
      </td>

      {/* Joined */}
      <td className="py-3.5 px-4 hidden sm:table-cell">
        <p className="text-xs text-slate-500">{formatDate(user.createdAt)}</p>
      </td>

      {/* Tests */}
      <td className="py-3.5 px-4 hidden md:table-cell">
        <p className="text-xs font-bold text-slate-700">
          {user.testsAttempted}
        </p>
      </td>

      {/* Actions */}
      <td className="py-3.5 px-4">
        <div className="flex items-center gap-2 justify-end">
          {user.status === "pending" && (
            <>
              <button
                onClick={() => onApprove(user._id)}
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ background: "#dcfce7", color: "#166534" }}>
                Approve
              </button>
              <button
                onClick={() => onReject(user._id)}
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                style={{ background: "#fee2e2", color: "#991b1b" }}>
                Reject
              </button>
            </>
          )}
          {user.status === "rejected" && (
            <button
              onClick={() => onApprove(user._id)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ background: "#dcfce7", color: "#166534" }}>
              Approve
            </button>
          )}
          {user.status === "approved" && (
            <button
              onClick={() => onReject(user._id)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
              style={{ background: "#f1f5f9", color: "#64748b" }}>
              Revoke
            </button>
          )}

          {/* Access */}
          {user.role !== "admin" && (
            <button
              onClick={() => onAccess(user._id)}
              className="h-8 px-2 rounded-lg flex items-center gap-1 text-xs font-bold transition-all hover:scale-105"
              style={{ background: "#e0e7ff", color: "#4338ca" }}
              title="Page access"
              aria-label={`Page access for ${user.name}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-4 h-4">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
                />
              </svg>
              {(user.permissions || []).length}
            </button>
          )}

          {/* Delete */}
          <button
            onClick={() => onDelete(user._id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105 opacity-0 group-hover:opacity-100"
            style={{ background: "#fee2e2", color: "#ef4444" }}
            title="Delete user">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-4 h-4">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all | pending | approved | rejected
  const [search, setSearch] = useState("");
  const [confirm, setConfirm] = useState(null); // { type, userId }
  const [access, setAccess] = useState(null); // { userId, mode: "access" | "approve" }

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);

      const { data } = await adminGetAllUserData();
      if (data.success) {
        // Older records store "reject"; treat it as "rejected".
        setUsers(
          data.users.map((u) =>
            u.status === "reject" ? { ...u, status: "rejected" } : u,
          ),
        );
        setLoading(false);
      }
    };
    fetch();
  }, []);

  // ── Derived stats ──
  const stats = {
    total: users.length,
    pending: users.filter((u) => u.status === "pending").length,
    approved: users.filter((u) => u.status === "approved").length,
    rejected: users.filter((u) => u.status === "rejected").length,
  };

  // ── Filtered list ──
  const visible = users.filter((u) => {
    const matchFilter = filter === "all" || u.status === filter;
    const matchSearch =
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // ── Handlers ──
  // Approving opens the access modal, so approval and pages go together.
  const handleApprove = (userId) => setAccess({ userId, mode: "approve" });
  const handleAccess = (userId) => setAccess({ userId, mode: "access" });

  const saveAccess = async (permissions) => {
    const { userId, mode } = access;
    const { data } =
      mode === "approve"
        ? await adminUpdateUserStatus(userId, "approved", permissions)
        : await adminUpdateUserPermissions(userId, permissions);
    if (data.success) {
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId
            ? {
                ...u,
                permissions: data.user.permissions,
                status: data.user.status,
              }
            : u,
        ),
      );
      setAccess(null);
    }
  };

  const handleReject = async (userId) => {
    setConfirm({ type: "reject", userId });
  };

  const handleDelete = (userId) => setConfirm({ type: "delete", userId });

  const executeConfirm = async () => {
    if (!confirm) return;
    const { type, userId } = confirm;

    if (type === "delete") {
      try {
        const { data } = await adminDeleteUser(userId);
        if (data.success) {
          setUsers((prev) => prev.filter((u) => u._id !== userId));
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      const newStatus = type === "approve" ? "approved" : "rejected";
      try {
        const { data } = await adminUpdateUserStatus(userId, newStatus);
        if (data.success) {
          setUsers((prev) =>
            prev.map((u) =>
              u._id === userId ? { ...u, status: newStatus } : u,
            ),
          );
        }
      } catch (error) {
        console.log(error);
      }
    }
    setConfirm(null);
  };

  const FILTERS = [
    { key: "all", label: "All Users", count: stats.total },
    {
      key: "pending",
      label: "Pending",
      count: stats.pending,
      color: "#eab308",
    },
    {
      key: "approved",
      label: "Approved",
      count: stats.approved,
      color: "#22c55e",
    },
    {
      key: "rejected",
      label: "Rejected",
      count: stats.rejected,
      color: "#ef4444",
    },
  ];

  const confirmConfig = {
    approve: {
      title: "Approve this user?",
      message: "They will gain full access to the platform.",
      confirmLabel: "Yes, Approve",
      confirmColor: "#22c55e",
    },
    reject: {
      title: "Reject this user?",
      message: "Their access will be revoked or denied.",
      confirmLabel: "Yes, Reject",
      confirmColor: "#ef4444",
    },
    delete: {
      title: "Delete this user?",
      message: "This action is permanent and cannot be undone.",
      confirmLabel: "Delete",
      confirmColor: "#ef4444",
    },
  };

  return (
    <div>
      {/* ── Confirm Dialog ── */}
      {confirm && (
        <ConfirmDialog
          open={true}
          {...confirmConfig[confirm.type]}
          onConfirm={executeConfirm}
          onCancel={() => setConfirm(null)}
        />
      )}

      {access && (
        <AccessModal
          key={access.userId + access.mode}
          user={users.find((u) => u._id === access.userId)}
          mode={access.mode}
          onSave={saveAccess}
          onClose={() => setAccess(null)}
        />
      )}

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">User management</h2>
        <p className="text-sm text-slate-500 mt-1">Approve or reject users, choose which pages each student can open, or remove them.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          {[
            { label: "Total", value: stats.total, color: "#6366f1" },
            { label: "Pending", value: stats.pending, color: "#eab308" },
            { label: "Approved", value: stats.approved, color: "#22c55e" },
            { label: "Rejected", value: stats.rejected, color: "#ef4444" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{
                background: `${s.color}18`,
                border: `1px solid ${s.color}30`,
              }}>
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: s.color }}
              />
              <span className="text-xs font-bold" style={{ color: s.color }}>
                {s.value} {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div>
        <div
          className="rounded-2xl bg-white overflow-hidden"
          style={{ border: "1px solid #e5e7eb" }}>
          {/* Toolbar */}
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            {/* Filter tabs */}
            <div
              className="flex gap-1 p-1 rounded-xl"
              style={{ background: "#f1f5f9" }}>
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                  style={
                    filter === f.key
                      ? {
                          background: "white",
                          color: "#0f172a",
                          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                        }
                      : { color: "#64748b" }
                  }>
                  {f.label}
                  {f.count > 0 && (
                    <span
                      className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px]"
                      style={
                        filter === f.key && f.color
                          ? { background: `${f.color}18`, color: f.color }
                          : { background: "#e2e8f0", color: "#64748b" }
                      }>
                      {f.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search name or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm rounded-xl outline-none transition-all"
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  width: 220,
                  color: "#0f172a",
                }}
              />
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-xl bg-slate-100 animate-pulse"
                />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">👥</p>
              <p className="text-sm font-semibold text-slate-500">
                No users found
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Try adjusting your search or filter
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr
                    style={{
                      background: "#f8fafc",
                      borderBottom: "1px solid #e5e7eb",
                    }}>
                    <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      User
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                      Joined
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((user) => (
                    <UserRow
                      key={user._id}
                      user={user}
                      onApprove={handleApprove}
                      onReject={handleReject}
                      onDelete={handleDelete}
                      onAccess={handleAccess}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer count */}
          {!loading && visible.length > 0 && (
            <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-400">
                Showing{" "}
                <span className="font-bold text-slate-600">
                  {visible.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-slate-600">{users.length}</span>{" "}
                users
              </p>
              {stats.pending > 0 && (
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full animate-pulse"
                  style={{ background: "#fef9c3", color: "#854d0e" }}>
                  ⏳ {stats.pending} awaiting approval
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
