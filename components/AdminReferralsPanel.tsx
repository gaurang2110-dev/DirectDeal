"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  AdminReferralCodeRecord,
  AdminReferralOrderRecord,
  AdminReferralRegistrationRecord,
  OrderEligibilityStatus,
  ReferralDailySummaryRow,
} from "@/lib/referralValidation";

interface ReferralSummary {
  totalCodes: number;
  activeCodes: number;
  inactiveCodes: number;
  totalRegisteredReferralUsers: number;
  totalRegistrations: number;
  totalReferredUsers: number;
  uniqueMobiles: number;
  totalEligibleOrders: number;
  totalCommissionEarned: number;
  ordersSchemaReady: boolean;
}

const PAGE_SIZE = 25;

export function AdminReferralsPanel() {
  const [loading, setLoading] = useState(true);
  const [schemaMissing, setSchemaMissing] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [summary, setSummary] = useState<ReferralSummary>({
    totalCodes: 0,
    activeCodes: 0,
    inactiveCodes: 0,
    totalRegisteredReferralUsers: 0,
    totalRegistrations: 0,
    totalReferredUsers: 0,
    uniqueMobiles: 0,
    totalEligibleOrders: 0,
    totalCommissionEarned: 0,
    ordersSchemaReady: true,
  });
  const [codes, setCodes] = useState<AdminReferralCodeRecord[]>([]);
  const [registrations, setRegistrations] = useState<AdminReferralRegistrationRecord[]>([]);
  const [orders, setOrders] = useState<AdminReferralOrderRecord[]>([]);
  const [dailySummary, setDailySummary] = useState<ReferralDailySummaryRow[]>([]);

  // Expandable referred users drawer per referral code
  const [expandedCodeId, setExpandedCodeId] = useState<string | null>(null);

  // Create / Edit form
  const [editingCode, setEditingCode] = useState<AdminReferralCodeRecord | null>(null);
  const [formCode, setFormCode] = useState("");
  const [formOwnerName, setFormOwnerName] = useState("");
  const [formOwnerMobile, setFormOwnerMobile] = useState("");
  const [formStatus, setFormStatus] = useState<"active" | "inactive">("active");
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Record Order / Eligibility form
  const [orderRefInput, setOrderRefInput] = useState("");
  const [orderMobileInput, setOrderMobileInput] = useState("");
  const [orderAmountInput, setOrderAmountInput] = useState("");
  const [orderEligibility, setOrderEligibility] = useState<OrderEligibilityStatus>("pending");
  const [orderCommRate, setOrderCommRate] = useState("0");
  const [orderCommOverride, setOrderCommOverride] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  // Filters & Pagination
  const [searchMobile, setSearchMobile] = useState("");
  const [filterCodeId, setFilterCodeId] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  const siteOrigin =
    configuredOrigin ||
    (typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
      ? window.location.origin
      : siteConfig.url);

  const buildReferralUrl = (code: string) =>
    `${siteOrigin}/referral?ref=${encodeURIComponent(code)}`;

  const buildWhatsAppShareUrl = (code: string) => {
    const link = buildReferralUrl(code);
    const text = `Join DirectDeal's referral program using my invite link and participate in verified shopping deals: ${link}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const loadReferrals = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchMobile.trim()) params.set("search", searchMobile.trim());
      if (filterCodeId !== "all") params.set("codeId", filterCodeId);
      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const res = await fetch(`/api/admin/referrals?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();

      if (res.status === 503 && data.schemaMissing) {
        setSchemaMissing(true);
        return;
      }
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Failed to load referral data." });
        return;
      }

      setSchemaMissing(false);
      setSummary(data.summary);
      setCodes(data.codes || []);
      setRegistrations(data.registrations || []);
      setOrders(data.orders || []);
      setDailySummary(data.dailySummary || []);
      setPage(1);
    } catch {
      setBannerMsg({ type: "error", text: "Network error while loading referrals." });
    } finally {
      setLoading(false);
    }
  }, [searchMobile, filterCodeId, dateFrom, dateTo]);

  useEffect(() => {
    void loadReferrals();
  }, [loadReferrals]);

  const resetForm = () => {
    setEditingCode(null);
    setFormCode("");
    setFormOwnerName("");
    setFormOwnerMobile("");
    setFormStatus("active");
  };

  const startEdit = (item: AdminReferralCodeRecord) => {
    setEditingCode(item);
    setFormCode(item.referral_code);
    setFormOwnerName(item.owner_name);
    setFormOwnerMobile(item.owner_mobile || "");
    setFormStatus(item.status);
    setBannerMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setBannerMsg(null);

    try {
      const endpoint = editingCode
        ? `/api/admin/referrals/${editingCode.id}`
        : "/api/admin/referrals";
      const method = editingCode ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referral_code: formCode.trim() || undefined,
          owner_name: formOwnerName,
          owner_mobile: formOwnerMobile.trim(),
          status: formStatus,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to save referral code." });
        return;
      }

      setBannerMsg({
        type: "success",
        text: editingCode
          ? `Updated referral code "${data.code.referral_code}".`
          : `Created referral code "${data.code.referral_code}".`,
      });
      resetForm();
      await loadReferrals();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while saving referral code." });
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleToggleStatus = async (item: AdminReferralCodeRecord) => {
    setBusyId(item.id);
    setBannerMsg(null);
    const nextStatus = item.status === "active" ? "inactive" : "active";
    try {
      const res = await fetch(`/api/admin/referrals/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to update status." });
        return;
      }
      setBannerMsg({
        type: "success",
        text: `Referral code "${item.referral_code}" is now ${nextStatus}.`,
      });
      await loadReferrals();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while updating status." });
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyLink = async (item: AdminReferralCodeRecord) => {
    const link = buildReferralUrl(item.referral_code);
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2000);
    } catch {
      setBannerMsg({ type: "error", text: `Copy failed. Link: ${link}` });
    }
  };

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (orderSubmitting) return;
    setOrderSubmitting(true);
    setBannerMsg(null);

    try {
      const isEligible = orderEligibility === "eligible";
      const res = await fetch("/api/admin/referrals/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          external_order_ref: orderRefInput.trim(),
          customer_mobile: orderMobileInput.trim(),
          order_amount: Number(orderAmountInput || 0),
          is_eligible: isEligible,
          eligibility_status: orderEligibility,
          commission_rate: isEligible ? Number(orderCommRate || 0) : 0,
          commission_override:
            isEligible && orderCommOverride.trim() !== "" ? Number(orderCommOverride) : null,
          notes: orderNotes.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: "error", text: data.error || "Unable to save order." });
        return;
      }

      setBannerMsg({
        type: "success",
        text: `Recorded order "${data.order.external_order_ref}" (${data.order.eligibility_status}, commission ₹${Number(data.order.commission_amount || 0).toFixed(2)}).`,
      });
      setOrderRefInput("");
      setOrderMobileInput("");
      setOrderAmountInput("");
      setOrderEligibility("pending");
      setOrderCommRate("0");
      setOrderCommOverride("");
      setOrderNotes("");
      await loadReferrals();
    } catch {
      setBannerMsg({ type: "error", text: "Network error while saving order." });
    } finally {
      setOrderSubmitting(false);
    }
  };

  const registrationsByCode = useMemo(() => {
    const map = new Map<string, AdminReferralRegistrationRecord[]>();
    for (const r of registrations) {
      const list = map.get(r.referral_code_id) || [];
      list.push(r);
      map.set(r.referral_code_id, list);
    }
    return map;
  }, [registrations]);

  const exportUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (searchMobile.trim()) params.set("search", searchMobile.trim());
    if (filterCodeId !== "all") params.set("codeId", filterCodeId);
    if (dateFrom) params.set("dateFrom", dateFrom);
    if (dateTo) params.set("dateTo", dateTo);
    return `/api/admin/referrals/export?${params.toString()}`;
  }, [searchMobile, filterCodeId, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(registrations.length / PAGE_SIZE));
  const pagedRegistrations = registrations.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (schemaMissing) {
    return (
      <div className="bg-surface rounded-xl border border-error/50 p-gutter-xl flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">
          Referral Database Migration Required
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Run <code className="text-primary">supabase/migrations/002_referral_system.sql</code> inside{" "}
          <strong>Supabase Dashboard → SQL Editor</strong> to create{" "}
          <code className="text-primary">referral_codes</code> and{" "}
          <code className="text-primary">referral_registrations</code>, then click Retry.
        </p>
        <div>
          <button
            type="button"
            onClick={() => void loadReferrals()}
            className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Overview KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md">
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">
            Registered Referral Users
          </span>
          <span className="font-display text-headline-lg text-on-surface tabular-nums">
            {summary.totalRegisteredReferralUsers}
          </span>
          <span className="text-xs text-on-surface-variant">With unique mobile</span>
        </div>
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">
            Total Referred Users
          </span>
          <span className="font-display text-headline-lg text-primary tabular-nums">
            {summary.totalReferredUsers}
          </span>
          <span className="text-xs text-on-surface-variant">
            {summary.uniqueMobiles} unique mobile(s)
          </span>
        </div>
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">
            Referral Codes Generated
          </span>
          <span className="font-display text-headline-lg text-secondary tabular-nums">
            {summary.totalCodes}
          </span>
          <span className="text-xs text-on-surface-variant">
            {summary.activeCodes} active / {summary.inactiveCodes} inactive
          </span>
        </div>
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Eligible Orders</span>
          <span className="font-display text-headline-lg text-on-surface tabular-nums">
            {summary.totalEligibleOrders}
          </span>
          <span className="text-xs text-on-surface-variant">Qualified for commission</span>
        </div>
        <div className="col-span-2 md:col-span-1 bg-surface rounded-xl border border-primary/40 p-gutter-md flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">
            Total Referral Commission
          </span>
          <span className="font-display text-headline-lg text-primary tabular-nums">
            ₹{summary.totalCommissionEarned.toFixed(2)}
          </span>
          <span className="text-xs text-on-surface-variant">From eligible orders only</span>
        </div>
      </div>

      {!summary.ordersSchemaReady && (
        <div className="rounded-xl border border-primary/50 bg-surface-container px-4 py-3 font-body text-body-sm text-on-surface-variant">
          <strong className="text-primary">Migration pending:</strong> Run{" "}
          <code className="text-primary">supabase/migrations/003_referral_accounts_and_orders.sql</code>{" "}
          in <strong>Supabase Dashboard → SQL Editor</strong> to enable self-service referral accounts,
          order tracking, and commission calculations.
        </div>
      )}

      {/* Referral-wise Registration Count Chips */}
      {codes.length > 0 && (
        <div className="bg-surface-container-low rounded-xl border border-outline-variant p-gutter-md flex flex-wrap items-center gap-2">
          <span className="font-label text-label-sm text-on-surface-variant mr-1">
            By Code:
          </span>
          {codes.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilterCodeId((curr) => (curr === c.id ? "all" : c.id))}
              className={`px-3 py-1 rounded-full font-label text-label-sm border transition-colors tabular-nums ${
                filterCodeId === c.id
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface text-on-surface border-outline-variant hover:border-primary"
              }`}
            >
              {c.referral_code} · {c.registrations_count}
            </button>
          ))}
        </div>
      )}

      {bannerMsg && (
        <div
          className={`rounded-xl border px-4 py-3 font-body text-body-sm flex items-center justify-between gap-2 ${
            bannerMsg.type === "error"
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

      {/* Create / Edit Referral Code Form */}
      <form
        onSubmit={handleSaveCode}
        className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-sm text-on-surface">
            {editingCode
              ? `Edit Referral Code: ${editingCode.referral_code}`
              : "Create New Referral Code"}
          </h2>
          {editingCode && (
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
            <span className="font-label text-label-sm text-on-surface-variant">
              Code (leave blank to auto-generate)
            </span>
            <input
              type="text"
              maxLength={32}
              value={formCode}
              onChange={(e) => setFormCode(e.target.value.toUpperCase())}
              placeholder="e.g. DD1025"
              className="px-4 py-2.5 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-mono text-sm uppercase focus:border-primary focus:outline-none"
            />
          </label>

          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface-variant">
              Owner / Partner Name *
            </span>
            <input
              type="text"
              required
              maxLength={80}
              value={formOwnerName}
              onChange={(e) => setFormOwnerName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className="px-4 py-2.5 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
            />
          </label>

          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface-variant">
              Owner Mobile (10-digit, self-ref check)
            </span>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={formOwnerMobile}
              onChange={(e) => setFormOwnerMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="9876543210"
              className="px-4 py-2.5 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
            />
          </label>

          <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-gutter-sm">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formStatus === "active"}
                onChange={(e) => setFormStatus(e.target.checked ? "active" : "inactive")}
                className="w-4 h-4 accent-primary rounded"
              />
              <span className="font-label text-label-md text-on-surface">Active</span>
            </label>

            <button
              type="submit"
              disabled={formSubmitting}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream disabled:opacity-60 transition-colors shrink-0"
            >
              {formSubmitting ? "Saving..." : editingCode ? "Update Code" : "Create Code"}
            </button>
          </div>
        </div>
      </form>

      {/* Referral Codes Table / Cards */}
      <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-on-surface">Referral Codes</h2>
          <button
            type="button"
            onClick={() => void loadReferrals()}
            className="font-label text-label-sm text-primary hover:underline"
          >
            Refresh
          </button>
        </div>

        {codes.length === 0 ? (
          <p className="p-gutter-lg font-body text-body-sm text-on-surface-variant">
            No referral codes created yet.
          </p>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant font-label text-label-sm text-on-surface-variant uppercase">
                    <th className="py-3 px-3">Code</th>
                    <th className="py-3 px-3">Owner</th>
                    <th className="py-3 px-3">Referral Link</th>
                    <th className="py-3 px-3 text-right">Referred</th>
                    <th className="py-3 px-3 text-right">Orders</th>
                    <th className="py-3 px-3 text-right">Commission</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                  {codes.map((item) => {
                    const children = registrationsByCode.get(item.id) || [];
                    const isExpanded = expandedCodeId === item.id;
                    return (
                      <React.Fragment key={item.id}>
                        <tr className="hover:bg-surface-container-low/60 transition-colors">
                          <td className="py-3.5 px-3 font-mono font-bold text-primary whitespace-nowrap">
                            {item.referral_code}
                          </td>
                          <td className="py-3.5 px-3">
                            <div className="text-on-surface font-title">{item.owner_name}</div>
                            {item.owner_mobile && (
                              <div className="text-xs text-on-surface-variant font-mono">
                                {item.owner_mobile}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-3 max-w-[160px] xl:max-w-[220px] truncate font-mono text-xs text-on-surface-variant">
                            {buildReferralUrl(item.referral_code)}
                          </td>
                          <td className="py-3.5 px-3 text-right tabular-nums font-bold text-on-surface whitespace-nowrap">
                            <span>{item.registrations_count}</span>
                            {children.length > 0 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedCodeId((curr) => (curr === item.id ? null : item.id))
                                }
                                className="ml-2 text-xs font-label text-primary hover:underline"
                              >
                                {isExpanded ? "Hide" : "View"}
                              </button>
                            )}
                          </td>
                          <td className="py-3.5 px-3 text-right tabular-nums text-on-surface whitespace-nowrap">
                            {item.eligible_orders_count}
                          </td>
                          <td className="py-3.5 px-3 text-right tabular-nums font-semibold text-primary whitespace-nowrap">
                            ₹{item.commission_earned.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm ${
                                item.status === "active"
                                  ? "bg-secondary-container text-on-secondary-container"
                                  : "bg-deep-forest-green text-on-surface-variant border border-outline-variant"
                              }`}
                            >
                              {item.status === "active" ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right">
                            <div className="flex flex-wrap items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyLink(item)}
                                className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary font-label text-label-sm text-primary"
                              >
                                {copiedId === item.id ? "Copied!" : "Copy Link"}
                              </button>
                              <a
                                href={buildWhatsAppShareUrl(item.referral_code)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm hover:brightness-110"
                              >
                                Share WhatsApp
                              </a>
                              <button
                                type="button"
                                onClick={() => startEdit(item)}
                                className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary font-label text-label-sm text-on-surface"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                disabled={busyId === item.id}
                                onClick={() => void handleToggleStatus(item)}
                                className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary font-label text-label-sm text-on-surface-variant disabled:opacity-50"
                              >
                                {item.status === "active" ? "Deactivate" : "Activate"}
                              </button>
                            </div>
                          </td>
                        </tr>
                        {isExpanded && children.length > 0 && (
                          <tr className="bg-deep-forest-green/70">
                            <td colSpan={8} className="px-6 py-4">
                              <div className="text-xs font-label text-secondary mb-2 uppercase">
                                Referred Users under {item.referral_code} ({children.length})
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
                                {children.map((child) => (
                                  <div
                                    key={child.id}
                                    className="px-3 py-2 rounded-lg bg-surface border border-outline-variant flex items-center justify-between gap-3 text-xs"
                                  >
                                    <div>
                                      <div className="font-mono font-bold text-on-surface">
                                        {child.customer_mobile}
                                      </div>
                                      <div className="text-on-surface-variant tabular-nums">
                                        {new Date(child.created_at).toLocaleDateString("en-IN")}
                                      </div>
                                    </div>
                                    <div className="text-right tabular-nums">
                                      <div className="text-on-surface">
                                        {child.eligible_orders_count} eligible order(s)
                                      </div>
                                      <div className="text-primary font-semibold">
                                        ₹{child.commission_earned.toFixed(2)}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden divide-y divide-outline-variant">
              {codes.map((item) => {
                const children = registrationsByCode.get(item.id) || [];
                const isExpanded = expandedCodeId === item.id;
                return (
                  <div key={item.id} className="p-gutter-md flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono font-bold text-primary text-title-md">
                          {item.referral_code}
                        </span>
                        <span className="block font-title text-body-sm text-on-surface">
                          {item.owner_name} {item.owner_mobile ? `· ${item.owner_mobile}` : ""}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          item.status === "active"
                            ? "bg-secondary-container text-on-secondary-container"
                            : "bg-deep-forest-green text-on-surface-variant border border-outline-variant"
                        }`}
                      >
                        {item.status === "active" ? "Active" : "Inactive"} ({item.registrations_count})
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant tabular-nums">
                      <span>Eligible Orders: {item.eligible_orders_count}</span>
                      <span className="text-primary font-semibold">
                        Commission: ₹{item.commission_earned.toFixed(2)}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-on-surface-variant break-all bg-deep-forest-green p-2 rounded border border-outline-variant">
                      {buildReferralUrl(item.referral_code)}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopyLink(item)}
                        className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-primary"
                      >
                        {copiedId === item.id ? "Copied!" : "Copy Link"}
                      </button>
                      <a
                        href={buildWhatsAppShareUrl(item.referral_code)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
                      >
                        Share WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-on-surface"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => void handleToggleStatus(item)}
                        className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-on-surface-variant"
                      >
                        {item.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                      {children.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCodeId((curr) => (curr === item.id ? null : item.id))
                          }
                          className="px-3 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant font-label text-label-sm text-secondary"
                        >
                          {isExpanded ? "Hide Users" : `View ${children.length} Users`}
                        </button>
                      )}
                    </div>

                    {isExpanded && children.length > 0 && (
                      <div className="mt-1 p-2.5 rounded-lg bg-deep-forest-green border border-outline-variant flex flex-col gap-1.5">
                        {children.map((child) => (
                          <div key={child.id} className="flex items-center justify-between text-xs">
                            <span className="font-mono text-on-surface">
                              {child.customer_mobile}
                            </span>
                            <span className="text-on-surface-variant tabular-nums">
                              {child.eligible_orders_count} ord · ₹{child.commission_earned.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Referral Customer List + Filters + CSV Export */}
      <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Referred Customer Registrations
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Permanent first-touch referral attribution. Showing {registrations.length} record(s).
            </p>
          </div>

          <a
            href={exportUrl}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors shrink-0 self-start lg:self-auto"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              download
            </span>
            <span>Export CSV (Excel / Sheets)</span>
          </a>
        </div>

        {/* Filters */}
        <div className="p-gutter-md bg-surface-container-low border-b border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          <input
            type="search"
            value={searchMobile}
            onChange={(e) => setSearchMobile(e.target.value)}
            placeholder="Search by customer mobile..."
            aria-label="Search by customer mobile"
            className="px-3.5 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
          />

          <select
            value={filterCodeId}
            onChange={(e) => setFilterCodeId(e.target.value)}
            aria-label="Filter by referral code"
            className="px-3.5 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
          >
            <option value="all">All Referral Codes</option>
            {codes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.referral_code} ({c.owner_name})
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            aria-label="From date"
            className="px-3.5 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
          />

          <div className="flex gap-2">
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              aria-label="To date"
              className="flex-1 px-3.5 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:outline-none"
            />
            {(searchMobile || filterCodeId !== "all" || dateFrom || dateTo) && (
              <button
                type="button"
                onClick={() => {
                  setSearchMobile("");
                  setFilterCodeId("all");
                  setDateFrom("");
                  setDateTo("");
                }}
                className="px-3 py-2 rounded-lg bg-surface border border-outline-variant font-label text-label-sm text-on-surface-variant hover:text-primary"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="p-gutter-xl text-center text-on-surface-variant font-body text-body-sm">
            Loading referral registrations...
          </div>
        ) : registrations.length === 0 ? (
          <div className="p-gutter-xl text-center text-on-surface-variant font-body text-body-sm">
            No referral registrations match the current filters.
          </div>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant font-label text-label-sm text-on-surface-variant uppercase">
                    <th className="py-3 px-4">Customer Mobile</th>
                    <th className="py-3 px-4">Referral Code</th>
                    <th className="py-3 px-4">Referred By</th>
                    <th className="py-3 px-4">Registration Date</th>
                    <th className="py-3 px-4 text-right">Eligible Orders</th>
                    <th className="py-3 px-4 text-right">Commission</th>
                    <th className="py-3 px-4">WhatsApp Group</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                  {pagedRegistrations.map((row) => (
                    <tr key={row.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-on-surface">
                        {row.customer_mobile}
                      </td>
                      <td className="py-3 px-4 font-mono text-primary">{row.referral_code}</td>
                      <td className="py-3 px-4 text-on-surface">{row.referred_by}</td>
                      <td className="py-3 px-4 text-on-surface-variant tabular-nums text-xs">
                        {new Date(row.created_at).toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums text-on-surface">
                        {row.eligible_orders_count}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums font-semibold text-primary">
                        ₹{row.commission_earned.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant">{row.whatsapp_group}</td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col items-start gap-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                            {row.status}
                          </span>
                          <span className="text-[11px] font-label text-on-surface-variant">
                            {row.whatsapp_join_status === "user_confirmed"
                              ? "WA: User Confirmed"
                              : "WA: Pending"}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden divide-y divide-outline-variant">
              {pagedRegistrations.map((row) => (
                <div key={row.id} className="p-gutter-md flex flex-col gap-1.5 font-body text-body-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-on-surface">{row.customer_mobile}</span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                      {row.status} ·{" "}
                      {row.whatsapp_join_status === "user_confirmed" ? "WA Confirmed" : "WA Pending"}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-on-surface-variant">
                    <span>
                      Code: <strong className="text-primary font-mono">{row.referral_code}</strong>
                    </span>
                    <span>By: {row.referred_by}</span>
                    <span>Orders: {row.eligible_orders_count}</span>
                    <span className="text-primary font-semibold">
                      Comm: ₹{row.commission_earned.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-on-surface-variant tabular-nums">
                    {new Date(row.created_at).toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="px-gutter-lg py-gutter-md border-t border-outline-variant flex items-center justify-between text-xs font-label text-on-surface-variant">
                <span>
                  Page {page} of {totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-3 py-1 rounded-full bg-deep-forest-green border border-outline-variant disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Daily Referral Summary */}
      <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">Daily Referral Summary</h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Daily activity across new referral accounts, referred users, eligible orders, and commission.
          </p>
        </div>

        {dailySummary.length === 0 ? (
          <p className="p-gutter-lg font-body text-body-sm text-on-surface-variant">
            No daily referral activity recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant font-label text-label-sm text-on-surface-variant uppercase">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">New Referral Registrations</th>
                  <th className="py-3 px-4 text-right">New Referred Users</th>
                  <th className="py-3 px-4 text-right">Eligible Orders</th>
                  <th className="py-3 px-4 text-right">Commission Generated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                {dailySummary.map((day) => (
                  <tr key={day.date} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3 px-4 font-mono text-on-surface tabular-nums">{day.date}</td>
                    <td className="py-3 px-4 text-right tabular-nums text-on-surface">
                      {day.new_referral_registrations}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-secondary font-semibold">
                      {day.new_referred_users}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-on-surface">
                      {day.eligible_orders}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-bold text-primary">
                      ₹{day.commission_generated.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Referral-to-Order Tracking & Commission Management */}
      <div className="bg-surface rounded-xl border border-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-outline-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Referral-to-Order Tracking & Commission
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Match an external order by customer mobile to attribute eligible orders. Commission is generated only when eligibility is marked Eligible.
          </p>
        </div>

        <form
          onSubmit={handleSaveOrder}
          className="p-gutter-lg bg-surface-container-low border-b border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-end"
        >
          <label className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">Order Ref ID *</span>
            <input
              type="text"
              required
              value={orderRefInput}
              onChange={(e) => setOrderRefInput(e.target.value)}
              placeholder="ORD-1001"
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-mono text-xs focus:border-primary focus:outline-none"
            />
          </label>

          <label className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">
              Customer Mobile *
            </span>
            <input
              type="tel"
              required
              maxLength={10}
              value={orderMobileInput}
              onChange={(e) =>
                setOrderMobileInput(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              placeholder="9876543210"
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-mono text-xs focus:border-primary focus:outline-none"
            />
          </label>

          <label className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">Amount (₹) *</span>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={orderAmountInput}
              onChange={(e) => setOrderAmountInput(e.target.value)}
              placeholder="999"
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-xs focus:border-primary focus:outline-none"
            />
          </label>

          <label className="md:col-span-2 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">Eligibility</span>
            <select
              value={orderEligibility}
              onChange={(e) => setOrderEligibility(e.target.value as OrderEligibilityStatus)}
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-xs focus:border-primary focus:outline-none"
            >
              <option value="pending">Pending (₹0)</option>
              <option value="eligible">Eligible</option>
              <option value="ineligible">Ineligible (₹0)</option>
              <option value="cancelled">Cancelled (₹0)</option>
            </select>
          </label>

          <label className="md:col-span-1 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">Rate %</span>
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              disabled={orderEligibility !== "eligible"}
              value={orderCommRate}
              onChange={(e) => setOrderCommRate(e.target.value)}
              placeholder="5"
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-xs focus:border-primary focus:outline-none disabled:opacity-40"
            />
          </label>

          <label className="md:col-span-1 flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">Fixed ₹</span>
            <input
              type="number"
              min="0"
              step="0.01"
              disabled={orderEligibility !== "eligible"}
              value={orderCommOverride}
              onChange={(e) => setOrderCommOverride(e.target.value)}
              placeholder="Opt"
              className="px-3 py-2 rounded-lg bg-deep-forest-green border border-outline-variant text-on-surface font-body text-xs focus:border-primary focus:outline-none disabled:opacity-40"
            />
          </label>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={orderSubmitting || !summary.ordersSchemaReady}
              className="w-full px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-warm-cream disabled:opacity-50 transition-colors"
            >
              {orderSubmitting ? "Saving..." : "Save Order"}
            </button>
          </div>
        </form>

        {orders.length === 0 ? (
          <p className="p-gutter-lg font-body text-body-sm text-on-surface-variant">
            No referral orders recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant font-label text-label-sm text-on-surface-variant uppercase">
                  <th className="py-3 px-4">Order Ref</th>
                  <th className="py-3 px-4">Customer Mobile</th>
                  <th className="py-3 px-4">Referrer</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4">Eligibility</th>
                  <th className="py-3 px-4 text-right">Commission</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-on-surface">
                      {ord.external_order_ref}
                    </td>
                    <td className="py-3 px-4 font-mono text-on-surface">{ord.customer_mobile}</td>
                    <td className="py-3 px-4">
                      {ord.referrer_code ? (
                        <span className="font-mono text-primary">
                          {ord.referrer_code}{" "}
                          <span className="font-body text-on-surface-variant">
                            ({ord.referred_by})
                          </span>
                        </span>
                      ) : (
                        <span className="text-on-surface-variant text-xs">Unmatched</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-on-surface">
                      ₹{ord.order_amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          ord.is_eligible && ord.eligibility_status === "eligible"
                            ? "bg-secondary-container text-on-secondary-container"
                            : "bg-deep-forest-green border border-outline-variant text-on-surface-variant"
                        }`}
                      >
                        {ord.eligibility_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-bold text-primary">
                      ₹{ord.commission_amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-xs text-on-surface-variant tabular-nums">
                      {new Date(ord.order_date || ord.created_at).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

