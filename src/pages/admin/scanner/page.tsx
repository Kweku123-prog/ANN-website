import { CheckCircle2, Keyboard, ShieldAlert, Ticket as TicketIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { adminApi } from "../../../api/client";
import TicketScanner from "../../../components/admin/TicketScanner";
import { useAdminAuth } from "../../../context/AdminAuthContext";

function parseTicketCode(raw: string) {
  try {
    const parsed = JSON.parse(raw) as { ticketCode?: string };
    return parsed.ticketCode?.trim().toUpperCase() ?? raw.trim();
  } catch {
    return raw.trim().toUpperCase();
  }
}

type ScanResult = {
  type: "success" | "error";
  message: string;
  orderReference?: string;
  eventTitle?: string;
  attendeeName?: string;
  status?: string;
  checkedInAt?: string;
};

export default function AdminScannerPage() {
  const { token } = useAdminAuth();
  const [manualCode, setManualCode] = useState("");
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleScan = useCallback(
    async (payload: string) => {
      if (!token) return;

      const code = parseTicketCode(payload);
      let next: ScanResult;

      try {
        const response = await adminApi.scanTicket(token, code);
        next = {
          type: "success",
          message: response.message,
          orderReference: response.orderReference,
          eventTitle: response.event.title,
          attendeeName: response.ticket.attendeeName,
          status: response.ticket.status,
          checkedInAt: response.ticket.checkedInAt,
        };
      } catch (requestError) {
        next = {
          type: "error",
          message: requestError instanceof Error ? requestError.message : "Ticket scan failed",
        };
      }

      setResult(next);
      setHistory((current) => [next, ...current].slice(0, 6));
    },
    [token]
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <TicketScanner onDecode={handleScan} />

      <div className="space-y-6">
        <div className="ego-surface overflow-hidden">
          <div className="border-b border-[rgba(11,18,32,0.06)] px-5 py-4">
            <div className="flex items-center gap-2">
              <Keyboard size={15} className="text-[#6b7280]" />
              <div className="ego-eyebrow">Manual lookup</div>
            </div>
            <h3 className="mt-1 text-lg font-bold text-[#0b1220]">Enter a ticket code</h3>
          </div>
          <div className="space-y-3 p-5">
            <input
              value={manualCode}
              onChange={(event) => setManualCode(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") void handleScan(manualCode);
              }}
              placeholder="e.g. PP-A1B2C3D4"
              className="ego-input font-mono uppercase tracking-[0.18em]"
            />
            <button
              type="button"
              onClick={() => void handleScan(manualCode)}
              className="ego-btn-primary w-full"
            >
              Validate ticket
            </button>
          </div>
        </div>

        <div className="ego-surface overflow-hidden">
          <div className="border-b border-[rgba(11,18,32,0.06)] px-5 py-4">
            <div className="ego-eyebrow">Last result</div>
          </div>
          {result ? (
            <div className="p-5">
              <div
                className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                  result.type === "success"
                    ? "bg-[#ecfdf5] text-[#047857]"
                    : "bg-[#fef2f2] text-[#b91c1c]"
                }`}
              >
                {result.type === "success" ? (
                  <CheckCircle2 size={22} strokeWidth={2.4} />
                ) : (
                  <ShieldAlert size={22} strokeWidth={2.4} />
                )}
                <div className="text-sm font-bold">{result.message}</div>
              </div>

              {result.type === "success" && (
                <dl className="mt-4 grid gap-2 text-sm">
                  {result.eventTitle && (
                    <div className="flex justify-between gap-3 border-b border-[rgba(11,18,32,0.05)] pb-2">
                      <dt className="text-[#6b7280]">Event</dt>
                      <dd className="text-right font-semibold text-[#0b1220]">{result.eventTitle}</dd>
                    </div>
                  )}
                  {result.attendeeName && (
                    <div className="flex justify-between gap-3 border-b border-[rgba(11,18,32,0.05)] pb-2">
                      <dt className="text-[#6b7280]">Attendee</dt>
                      <dd className="text-right font-semibold text-[#0b1220]">{result.attendeeName}</dd>
                    </div>
                  )}
                  {result.orderReference && (
                    <div className="flex justify-between gap-3 border-b border-[rgba(11,18,32,0.05)] pb-2">
                      <dt className="text-[#6b7280]">Order</dt>
                      <dd className="text-right font-mono text-xs font-semibold text-[#0b1220]">
                        {result.orderReference}
                      </dd>
                    </div>
                  )}
                  {result.status && (
                    <div className="flex justify-between gap-3 border-b border-[rgba(11,18,32,0.05)] pb-2">
                      <dt className="text-[#6b7280]">Status</dt>
                      <dd className="text-right">
                        <span className="ego-badge ego-badge-success uppercase">{result.status}</span>
                      </dd>
                    </div>
                  )}
                  {result.checkedInAt && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#6b7280]">Verified</dt>
                      <dd className="text-right text-[#0b1220]">
                        {new Date(result.checkedInAt).toLocaleString()}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
          ) : (
            <div className="px-5 py-8 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#6b7280]">
                <TicketIcon size={18} />
              </div>
              <p className="text-sm text-[#6b7280]">Scan a ticket to see validation feedback here.</p>
            </div>
          )}
        </div>

        {history.length > 1 && (
          <div className="ego-surface overflow-hidden">
            <div className="border-b border-[rgba(11,18,32,0.06)] px-5 py-4">
              <div className="ego-eyebrow">Recent scans</div>
            </div>
            <div className="ego-divide">
              {history.slice(1).map((item, index) => (
                <div key={index} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      item.type === "success" ? "bg-[#ecfdf5] text-[#047857]" : "bg-[#fef2f2] text-[#b91c1c]"
                    }`}
                  >
                    {item.type === "success" ? <CheckCircle2 size={14} /> : <ShieldAlert size={14} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold text-[#0b1220]">{item.attendeeName ?? item.message}</div>
                    {item.eventTitle && (
                      <div className="truncate text-xs text-[#6b7280]">{item.eventTitle}</div>
                    )}
                  </div>
                  {item.orderReference && (
                    <span className="ego-badge ego-badge-neutral font-mono">{item.orderReference}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
