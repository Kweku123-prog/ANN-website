import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  UserRound,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi, ApiError } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import { useToast } from "../../../context/ToastContext";
import type { EventApprovalStatus, EventItem } from "../../../types/api";
import { formatCompactDate, formatCurrency, formatDateTime } from "../../../utils/format";

const TABS: Array<{ key: EventApprovalStatus | "all"; label: string }> = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "all", label: "All" },
];

const APPROVAL_BADGE: Record<EventApprovalStatus, string> = {
  pending: "ego-badge ego-badge-warning",
  approved: "ego-badge ego-badge-success",
  rejected: "ego-badge ego-badge-danger",
};

export default function AdminEventApprovalsPage() {
  const { token, admin } = useAdminAuth();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<EventApprovalStatus | "all">("pending");
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [rejectTarget, setRejectTarget] = useState<EventItem | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");

  const canReview =
    admin?.role === "super-admin" || admin?.effectivePermissions?.includes("events:approve");

  const load = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const { events: next } = await adminApi.listEventApprovals(
        token,
        filter === "all" ? undefined : filter
      );
      setEvents(next);
    } catch (requestError) {
      showToast(
        requestError instanceof Error ? requestError.message : "Could not load screening approvals",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  }, [filter, showToast, token]);

  useEffect(() => {
    void load();
  }, [load]);

  const approve = async (event: EventItem) => {
    if (!token) return;
    setBusyId(event.id);
    try {
      await adminApi.approveEventApproval(token, event.id);
      showToast(`${event.title} approved`, "success");
      await load();
    } catch (requestError) {
      const message =
        requestError instanceof ApiError
          ? requestError.message
          : requestError instanceof Error
            ? requestError.message
            : "Approval failed";
      showToast(message, "error");
    } finally {
      setBusyId(null);
    }
  };

  const reject = async () => {
    if (!token || !rejectTarget) return;
    setBusyId(rejectTarget.id);
    try {
      await adminApi.rejectEventApproval(token, rejectTarget.id, reviewNotes);
      showToast(`${rejectTarget.title} rejected`, "success");
      setRejectTarget(null);
      setReviewNotes("");
      await load();
    } catch (requestError) {
      const message =
        requestError instanceof ApiError
          ? requestError.message
          : requestError instanceof Error
            ? requestError.message
            : "Rejection failed";
      showToast(message, "error");
    } finally {
      setBusyId(null);
    }
  };

  const sorted = useMemo(
    () =>
      [...events].sort((left, right) => {
        const leftTime = left.createdAt ? new Date(left.createdAt).getTime() : 0;
        const rightTime = right.createdAt ? new Date(right.createdAt).getTime() : 0;
        return rightTime - leftTime;
      }),
    [events]
  );

  if (!canReview) {
    return (
      <div className="ego-card p-8 text-center text-sm text-muted-foreground">
        You don't have permission to review exhibitor-submitted screenings.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === tab.key
                ? "bg-[#0b1220] text-white dark:bg-[var(--pp-gold)] dark:text-[#0b1220]"
                : "bg-surface text-muted-foreground hover:bg-surface-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <LoadingState label="Loading screening approvals..." />
      ) : sorted.length === 0 ? (
        <div className="ego-card p-12 text-center text-sm text-muted-foreground">
          No {filter === "all" ? "" : filter} exhibitor screenings to review.
        </div>
      ) : (
        <div className="space-y-4">
          {sorted.map((event) => (
            <article key={event.id} className="ego-card overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-surface-muted px-5 py-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-foreground">{event.title}</span>
                    <span className={APPROVAL_BADGE[event.approvalStatus]}>
                      {event.approvalStatus}
                    </span>
                    <span className="ego-badge ego-badge-neutral">{event.status}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Submitted {event.createdAt ? formatDateTime(event.createdAt) : "recently"}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link to={`/admin/screenings/${event.id}`} className="ego-btn-secondary !py-2">
                    Open screening <ArrowRight size={14} />
                  </Link>
                  {event.approvalStatus === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setRejectTarget(event);
                          setReviewNotes("");
                        }}
                        disabled={busyId === event.id}
                        className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-surface-muted disabled:opacity-60"
                      >
                        <XCircle size={15} />
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => approve(event)}
                        disabled={busyId === event.id}
                        className="flex items-center gap-1.5 rounded-xl bg-[#16a34a] px-3 py-2 text-sm font-bold text-white transition hover:bg-[#15803d] disabled:opacity-60"
                      >
                        <CheckCircle2 size={15} />
                        {busyId === event.id ? "Approving..." : "Approve"}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="grid gap-4 px-5 py-4 md:grid-cols-2 xl:grid-cols-4">
                <DetailRow
                  icon={UserRound}
                  label="Exhibitor"
                  value={`${event.organizerName} · ${event.organizerEmail}`}
                />
                <DetailRow
                  icon={CalendarDays}
                  label="Screening date"
                  value={`${formatCompactDate(event.date)} · ${event.time}`}
                />
                <DetailRow icon={MapPin} label="Venue" value={`${event.venue}, ${event.city}`} />
                <DetailRow
                  icon={Clock3}
                  label="Ticketing"
                  value={`${event.ticketTiers.length} tiers · from ${formatCurrency(event.stats.minPrice)}`}
                />
              </div>

              <div className="border-t border-line px-5 py-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-[#9aa3b2]">
                  Description
                </div>
                <p className="mt-1 text-sm leading-6 text-foreground">{event.description}</p>
              </div>

              {event.approvalNotes && (
                <div
                  className={`border-t border-line px-5 py-3 text-sm ${
                    event.approvalStatus === "approved"
                      ? "bg-[#f0fdf4] dark:bg-[rgba(16,185,129,0.14)] text-[#166534]"
                      : "bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.14)] text-[#991b1b]"
                  }`}
                >
                  <span className="font-semibold">
                    {event.approvalStatus === "approved" ? "Approval note:" : "Review note:"}
                  </span>{" "}
                  {event.approvalNotes}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/75 p-4">
          <div className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-foreground">Reject {rejectTarget.title}?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              The exhibitor will see this note when they reopen the screening.
            </p>
            <textarea
              rows={4}
              placeholder="Reason or requested changes (optional)"
              value={reviewNotes}
              onChange={(event) => setReviewNotes(event.target.value)}
              className="mt-4 w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-[var(--pp-gold)] focus:ring-4 focus:ring-[rgba(245,179,3,0.18)]"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setRejectTarget(null);
                  setReviewNotes("");
                }}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={reject}
                disabled={busyId === rejectTarget.id}
                className="rounded-xl bg-[#dc2626] px-4 py-2 text-sm font-bold text-white hover:bg-[#b91c1c] disabled:opacity-60"
              >
                {busyId === rejectTarget.id ? "Rejecting..." : "Reject screening"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fff1ea] dark:bg-[rgba(245,158,11,0.14)] text-[#c2410c]">
        <Icon size={14} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9aa3b2]">
          {label}
        </div>
        <div className="text-sm font-semibold text-foreground">{value}</div>
      </div>
    </div>
  );
}
