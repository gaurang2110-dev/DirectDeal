"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  createSupabaseBrowserClient,
  isSupabasePublicConfigured,
} from "@/lib/supabase/client";
import type { AdminGroupRecord } from "@/lib/whatsappValidation";
import { AdminReferralsPanel } from "@/components/AdminReferralsPanel";

interface FeedbackLogEntry {
  id: string;
  group_id: string;
  group_name: string;
  feedback_type: "joined" | "group_full";
  created_at: string;
}

type AuthState =
  | { status: "loading" }
  | { status: "unauthenticated" }
  | { status: "forbidden"; email: string; message: string }
  | { status: "setup_required"; message: string }
  | { status: "ready"; adminEmail: string };

export default function AdminGroupLinksPage() {
  const [auth, setAuth] = useState<AuthState>({ status: "loading" });
  const [activeTab, setActiveTab] = useState<"groups" | "referrals">("groups");
  const [groups, setGroups] = useState<AdminGroupRecord[]>([]);
  const [recentFeedback, setRecentFeedback] = useState<FeedbackLogEntry[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Add / Edit group form state
  const [editingGroup, setEditingGroup] = useState<AdminGroupRecord | null>(null);
  const [formName, setFormName] = useState("");
  const [formUrl, setFormUrl] = useState("");
  const [formActive, setFormActive] = useState(true);
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Delete confirmation modal state
  const [confirmDelete, setConfirmDelete] = useState<AdminGroupRecord | null>(null);

  const loadDashboard = useCallback(async () => {
    setAuth((prev) => (prev.status === "ready" ? prev : { status: "loading" }));
    try {
      const res = await fetch("/api/admin/group-links", { cache: "no-store" });
      const data = await res.json();

      if (res.status === 401) {
        setAuth({ status: "unauthenticated" });
        return;
      }
      if (res.status === 403) {
        setAuth({
          status: "forbidden",
          email: "",
          message: data.error || "This account is not authorized for DirectDeal Admin.",
        });
        return;
      }
      if (res.status === 503) {
        setAuth({
          status: "setup_required",
          message: data.error || "Database configuration or migration is incomplete.",
        });
        return;
      }
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Failed to load group links." });
        setAuth((prev) =>
          prev.status === "ready" ? prev : { status: "setup_required", message: data.error || "Database error." }
        );
        return;
      }

      setGroups(data.groups || []);
      setRecentFeedback(data.recentFeedback || []);
      setAuth({ status: "ready", adminEmail: data.adminEmail || "Admin" });
    } catch {
      setBannerMsg({ type: "error", text: "Network error while loading group links." });
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!isSupabasePublicConfigured()) {
      setLoginError("Supabase public environment variables are missing.");
      return;
    }

    setLoginLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });

      if (error) {
        setLoginError(error.message);
        return;
      }

      setLoginPassword("");
      await loadDashboard();
    } catch {
      setLoginError("Unable to sign in right now. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      if (isSupabasePublicConfigured()) {
        const supabase = createSupabaseBrowserClient();
        await supabase.auth.signOut();
      }
    } finally {
      setGroups([]);
      setRecentFeedback([]);
      setAuth({ status: "unauthenticated" });
    }
  };

  const resetForm = () => {
    setEditingGroup(null);
    setFormName("");
    setFormUrl("");
    setFormActive(true);
  };

  const startEditing = (group: AdminGroupRecord) => {
    setEditingGroup(group);
    setFormName(group.group_name);
    setFormUrl(group.invite_url);
    setFormActive(group.is_active);
    setBannerMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setBannerMsg(null);

    try {
      const endpoint = editingGroup
        ? `/api/admin/group-links/${editingGroup.id}`
        : "/api/admin/group-links";
      const method = editingGroup ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          group_name: formName,
          invite_url: formUrl,
          is_active: formActive,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to save WhatsApp group." });
        return;
      }

      setBannerMsg({
        type: "success",
        text: editingGroup
          ? `Updated "${data.group.group_name}".`
          : `Added "${data.group.group_name}" to active rotation.`,
      });
      resetForm();
      await loadDashboard();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while saving group." });
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleToggleActive = async (group: AdminGroupRecord) => {
    setBusyId(group.id);
    setBannerMsg(null);
    try {
      const res = await fetch(`/api/admin/group-links/${group.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !group.is_active }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to update status." });
        return;
      }
      setBannerMsg({
        type: "success",
        text: `${group.group_name} is now ${!group.is_active ? "Active" : "Inactive"}.`,
      });
      await loadDashboard();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while toggling status." });
    } finally {
      setBusyId(null);
    }
  };

  const handleResetReports = async (group: AdminGroupRecord) => {
    setBusyId(group.id);
    setBannerMsg(null);
    try {
      const res = await fetch(`/api/admin/group-links/${group.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset_full_reports: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to clear report counter." });
        return;
      }
      setBannerMsg({
        type: "success",
        text: `Cleared full-group alert for "${group.group_name}".`,
      });
      await loadDashboard();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while clearing alert." });
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    const target = confirmDelete;
    setBusyId(target.id);
    setBannerMsg(null);

    try {
      const res = await fetch(`/api/admin/group-links/${target.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Failed to delete group." });
        return;
      }
      setBannerMsg({ type: "success", text: `Deleted "${target.group_name}".` });
      if (editingGroup?.id === target.id) {
        resetForm();
      }
      setConfirmDelete(null);
      await loadDashboard();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while deleting group." });
    } finally {
      setBusyId(null);
    }
  };

  if (auth.status === "loading") {
    return (
      <div className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="flex items-center gap-3 text-on-surface-variant font-label text-label-md">
          <span className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span>Verifying admin session...</span>
        </div>
      </div>
    );
  }

  if (auth.status === "unauthenticated" || auth.status === "forbidden") {
    return (
      <div className="flex-1 flex items-center justify-center py-12 px-page-margin">
        <div className="w-full max-w-md bg-surface rounded-xl border border-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <img
              src="/images/logo.jpeg"
              alt="DirectDeal"
              className="w-10 h-10 rounded-full object-cover border border-primary/50"
            />
            <div>
              <span className="font-label text-label-sm text-primary uppercase tracking-wider block">
                RESTRICTED ACCESS
              </span>
              <h1 className="font-headline text-headline-sm text-on-surface">
                DirectDeal Admin Login
              </h1>
            </div>
          </div>

          {auth.status === "forbidden" ? (
            <div className="flex flex-col gap-gutter-md">
              <p className="p-3 rounded-lg bg-error-container text-on-error-container font-body text-body-sm">
                {auth.message}
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
              >
                Sign Out &amp; Switch Account
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-sm text-on-surface-variant">
                Sign in with your authorized Supabase Admin account to manage WhatsApp group invitation links.
              </p>

              {loginError && (
                <p className="p-3 rounded-lg bg-error-container text-on-error-container font-body text-body-sm">
                  {loginError}
                </p>
              )}

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-on-surface-variant">Admin Email</span>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="px-4 py-3 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-on-surface-variant">Password</span>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="px-4 py-3 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream disabled:opacity-60 transition-colors"
              >
                {loginLoading ? "Signing in..." : "Sign In to Group Manager"}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (auth.status === "setup_required") {
    return (
      <div className="flex-1 flex items-center justify-center py-12 px-page-margin">
        <div className="w-full max-w-lg bg-surface rounded-xl border border-error/50 p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-md text-on-surface">
            Database Setup Required
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">{auth.message}</p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Ensure <code className="text-primary">SUPABASE_SERVICE_ROLE_KEY</code> is set in{" "}
            <code className="text-primary">.env.local</code> and the SQL migration in{" "}
            <code className="text-primary">supabase/migrations/001_whatsapp_groups.sql</code> has been run in Supabase SQL Editor.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => loadDashboard()}
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md"
            >
              Retry Connection
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="px-5 py-2.5 rounded-full bg-deep-forest-green border border-outline-variant text-on-surface font-label text-label-md"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalClicks = groups.reduce((acc, g) => acc + g.click_count, 0);
  const activeCount = groups.filter((g) => g.is_active).length;
  const attentionGroups = groups.filter((g) => g.needs_attention);

  return (
    <div className="max-w-7xl mx-auto w-full px-page-margin md:px-gutter-xl py-8 md:py-12 flex flex-col gap-gutter-lg">
      {/* Top Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
        <div>
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            ADMIN CONSOLE · {auth.adminEmail}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            {activeTab === "referrals" ? "Referral Management" : "WhatsApp Group Links Manager"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <Link
            href="/join"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant hover:border-primary font-label text-label-sm text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-body-sm text-primary" aria-hidden="true">
              open_in_new
            </span>
            <span>Open /join Page</span>
          </Link>
          <button
            type="button"
            onClick={() => loadDashboard()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant hover:border-primary font-label text-label-sm text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              refresh
            </span>
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-deep-forest-green border border-outline-variant hover:border-error text-on-surface-variant hover:text-error font-label text-label-sm transition-colors"
          >
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Section Switcher: WhatsApp Group Links vs Referral Management */}
      <div className="inline-flex flex-wrap items-center gap-2 self-start bg-surface-container-low p-1.5 rounded-full border border-outline-variant">
        <button
          type="button"
          onClick={() => setActiveTab("groups")}
          className={`px-5 py-2 rounded-full font-label text-label-md transition-colors ${activeTab === "groups"
              ? "bg-primary text-on-primary"
              : "text-on-surface-variant hover:text-on-surface"
            }`}
        >
          WhatsApp Group Links
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("referrals")}
          className={`px-5 py-2 rounded-full font-label text-label-md transition-colors ${activeTab === "referrals"
              ? "bg-primary text-on-primary"
              : "text-on-surface-variant hover:text-on-surface"
            }`}
        >
          Referral Management
        </button>
      </div>

      {activeTab === "referrals" ? (
        <AdminReferralsPanel />
      ) : (
        <>
          {/* KPI Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Total Groups</span>
              <span className="font-display text-headline-lg text-on-surface tabular-nums">
                {groups.length}
              </span>
            </div>
            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Active Groups</span>
              <span className="font-display text-headline-lg text-secondary tabular-nums">
                {activeCount}
              </span>
            </div>
            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Links Served (Clicks)</span>
              <span className="font-display text-headline-lg text-primary tabular-nums">
                {totalClicks}
              </span>
            </div>
            <div
              className={`rounded-xl border p-gutter-md flex flex-col gap-1 ${attentionGroups.length > 0
                  ? "bg-error-container/35 border-error/60"
                  : "bg-surface border-outline-variant"
                }`}
            >
              <span className="font-label text-label-sm text-on-surface-variant">Needs Attention</span>
              <span
                className={`font-display text-headline-lg tabular-nums ${attentionGroups.length > 0 ? "text-error" : "text-on-surface"
                  }`}
              >
                {attentionGroups.length}
              </span>
            </div>
          </div>

          {/* Needs Attention Notification Strip */}
          {attentionGroups.length > 0 && (
            <div className="bg-error-container/30 border border-error/60 rounded-xl p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-error shrink-0 mt-0.5" aria-hidden="true">
                  warning
                </span>
                <div>
                  <h2 className="font-headline text-title-md text-on-surface">
                    {attentionGroups.length} Group(s) Reported as Full
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Visitors flagged:{" "}
                    <strong className="text-on-surface">
                      {attentionGroups.map((g) => `${g.group_name} (${g.full_reports_count})`).join(", ")}
                    </strong>
                    . Groups are not auto-deactivated on single reports—review and deactivate or update the invite URL below.
                  </p>
                </div>
              </div>
            </div>
          )}

          {bannerMsg && (
            <div
              className={`rounded-xl border px-4 py-3 font-body text-body-sm flex items-center justify-between gap-2 ${bannerMsg.type === "error"
                  ? "bg-error-container/40 border-error/60 text-on-error-container"
                  : "bg-secondary-container border-secondary/50 text-on-secondary-container"
                }`}
            >
              <span>{bannerMsg.text}</span>
              <button
                type="button"
                onClick={() => setBannerMsg(null)}
                className="text-xs underline shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Add / Edit Group Form */}
          <form
            onSubmit={handleSaveGroup}
            className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-sm text-on-surface">
                {editingGroup ? `Edit Group: ${editingGroup.group_name}` : "Add New WhatsApp Group"}
              </h2>
              {editingGroup && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end">
              <label className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-on-surface-variant">Group Name</span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Group 4"
                  className="px-4 py-2.5 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
                />
              </label>

              <label className="md:col-span-6 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-on-surface-variant">
                  WhatsApp Invitation URL (https://chat.whatsapp.com/...)
                </span>
                <input
                  type="url"
                  required
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  placeholder="https://chat.whatsapp.com/..."
                  className="px-4 py-2.5 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
                />
              </label>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-gutter-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formActive}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="w-4 h-4 accent-primary rounded"
                  />
                  <span className="font-label text-label-md text-on-surface">Active</span>
                </label>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream disabled:opacity-60 transition-colors shrink-0"
                >
                  {formSubmitting ? "Saving..." : editingGroup ? "Update Group" : "Add Group"}
                </button>
              </div>
            </div>
          </form>

          {/* Group Table (Desktop) & Cards (Mobile) */}
          <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-on-surface">All WhatsApp Groups</h2>
              <span className="font-label text-label-sm text-on-surface-variant">
                {groups.length} total
              </span>
            </div>

            {groups.length === 0 ? (
              <div className="p-gutter-xl text-center text-on-surface-variant font-body text-body-md">
                No WhatsApp groups added yet. Use the form above to add Group 1.
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-outline-variant font-label text-label-sm text-on-surface-variant uppercase">
                        <th className="py-3 px-4">Group</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Invite Link</th>
                        <th className="py-3 px-4 text-right">Served</th>
                        <th className="py-3 px-4 text-right">Full Reports</th>
                        <th className="py-3 px-4 text-right">Joined (Self-Reported)</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                      {groups.map((g) => (
                        <tr
                          key={g.id}
                          className={
                            g.needs_attention
                              ? "bg-error-container/15 hover:bg-error-container/25 transition-colors"
                              : "hover:bg-surface-container-low/60 transition-colors"
                          }
                        >
                          <td className="py-3.5 px-4 font-title text-title-md text-on-surface">
                            <div className="flex items-center gap-2">
                              <span>{g.group_name}</span>
                              {g.needs_attention && (
                                <span className="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm">
                                  Needs Attention
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm ${g.is_active
                                  ? "bg-secondary-container text-on-secondary-container"
                                  : "bg-deep-forest-green text-on-surface-variant border border-outline-variant"
                                }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${g.is_active ? "bg-[#25D366]" : "bg-on-surface-variant"
                                  }`}
                              />
                              {g.is_active ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 max-w-xs truncate">
                            <a
                              href={g.invite_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline font-mono text-xs"
                            >
                              {g.invite_url}
                            </a>
                          </td>
                          <td className="py-3.5 px-4 text-right tabular-nums text-on-surface">
                            {g.click_count}
                          </td>
                          <td
                            className={`py-3.5 px-4 text-right tabular-nums font-bold ${g.full_reports_count > 0 ? "text-error" : "text-on-surface-variant"
                              }`}
                          >
                            {g.full_reports_count}
                          </td>
                          <td className="py-3.5 px-4 text-right tabular-nums text-secondary">
                            {g.joined_feedback_count}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === g.id}
                                onClick={() => handleToggleActive(g)}
                                className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary font-label text-label-sm text-on-surface disabled:opacity-50"
                              >
                                {g.is_active ? "Deactivate" : "Activate"}
                              </button>
                              <button
                                type="button"
                                onClick={() => startEditing(g)}
                                className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary font-label text-label-sm text-primary"
                              >
                                Edit
                              </button>
                              {g.full_reports_count > 0 && (
                                <button
                                  type="button"
                                  disabled={busyId === g.id}
                                  onClick={() => handleResetReports(g)}
                                  className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm hover:brightness-110"
                                >
                                  Clear Alert
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={busyId === g.id}
                                onClick={() => setConfirmDelete(g)}
                                className="px-3 py-1 rounded-full bg-error-container/50 text-on-error-container font-label text-label-sm hover:bg-error-container"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="lg:hidden divide-y divide-outline-variant">
                  {groups.map((g) => (
                    <div
                      key={g.id}
                      className={`p-gutter-md flex flex-col gap-gutter-sm ${g.needs_attention ? "bg-error-container/15" : ""
                        }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-headline text-title-md text-on-surface">
                            {g.group_name}
                          </span>
                          {g.needs_attention && (
                            <span className="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm">
                              Needs Attention
                            </span>
                          )}
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${g.is_active
                              ? "bg-secondary-container text-on-secondary-container"
                              : "bg-deep-forest-green text-on-surface-variant border border-outline-variant"
                            }`}
                        >
                          {g.is_active ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <a
                        href={g.invite_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-mono text-xs break-all underline"
                      >
                        {g.invite_url}
                      </a>

                      <div className="grid grid-cols-3 gap-2 text-center bg-deep-forest-green rounded-lg p-2 border border-outline-variant font-label text-label-sm">
                        <div>
                          <span className="block text-on-surface-variant">Served</span>
                          <span className="text-on-surface tabular-nums">{g.click_count}</span>
                        </div>
                        <div>
                          <span className="block text-on-surface-variant">Full Reports</span>
                          <span
                            className={`tabular-nums ${g.full_reports_count > 0 ? "text-error font-bold" : "text-on-surface"
                              }`}
                          >
                            {g.full_reports_count}
                          </span>
                        </div>
                        <div>
                          <span className="block text-on-surface-variant">Joined</span>
                          <span className="text-secondary tabular-nums">{g.joined_feedback_count}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          disabled={busyId === g.id}
                          onClick={() => handleToggleActive(g)}
                          className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-on-surface"
                        >
                          {g.is_active ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditing(g)}
                          className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-primary"
                        >
                          Edit
                        </button>
                        {g.full_reports_count > 0 && (
                          <button
                            type="button"
                            disabled={busyId === g.id}
                            onClick={() => handleResetReports(g)}
                            className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
                          >
                            Clear Alert
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyId === g.id}
                          onClick={() => setConfirmDelete(g)}
                          className="px-3 py-1.5 rounded-full bg-error-container/60 text-on-error-container font-label text-label-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Recent Feedback Log */}
          <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-outline-variant">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Recent Visitor Join Feedback
              </h2>
            </div>

            {recentFeedback.length === 0 ? (
              <p className="p-gutter-lg font-body text-body-sm text-on-surface-variant">
                No visitor feedback submitted yet.
              </p>
            ) : (
              <ul className="divide-y divide-outline-variant">
                {recentFeedback.map((entry) => (
                  <li
                    key={entry.id}
                    className="px-gutter-lg py-3 flex items-center justify-between gap-4 font-body text-body-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${entry.feedback_type === "group_full"
                            ? "bg-error-container text-on-error-container"
                            : "bg-secondary-container text-on-secondary-container"
                          }`}
                      >
                        {entry.feedback_type === "group_full" ? "Group Full" : "Joined"}
                      </span>
                      <span className="text-on-surface font-title">{entry.group_name}</span>
                    </div>
                    <span className="text-on-surface-variant text-xs tabular-nums">
                      {new Date(entry.created_at).toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Delete Group"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md bg-surface rounded-xl border border-error/60 p-gutter-lg shadow-2xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-on-surface">
              Delete &ldquo;{confirmDelete.group_name}&rdquo;?
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              This will permanently remove the group and its feedback history. Consider deactivating it instead if you only want to pause new joins.
            </p>
            <div className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-md text-on-surface"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId === confirmDelete.id}
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-full bg-error text-on-error font-label text-label-md hover:brightness-110 disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

