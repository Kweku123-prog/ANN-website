import { Keyboard, QrCode } from "lucide-react";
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

export default function AdminScannerPage() {
  const { token } = useAdminAuth();
  const [manualCode, setManualCode] = useState("");
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    orderReference?: string;
    eventTitle?: string;
    attendeeName?: string;
    status?: string;
    checkedInAt?: string;
  } | null>(null);

  const handleScan = useCallback(
    async (payload: string) => {
      if (!token) {
        return;
      }

      const code = parseTicketCode(payload);

      try {
        const response = await adminApi.scanTicket(token, code);
        setResult({
          type: "success",
          message: response.message,
          orderReference: response.orderReference,
          eventTitle: response.event.title,
          attendeeName: response.ticket.attendeeName,
          status: response.ticket.status,
          checkedInAt: response.ticket.checkedInAt,
        });
      } catch (requestError) {
        setResult({
          type: "error",
          message: requestError instanceof Error ? requestError.message : "Ticket scan failed",
        });
      }
    },
    [token]
  );

  return (
    <div className="space-y-6">
      <div className="admin-card px-6 py-6">
        <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Gate operations</div>
        <h2 className="mt-4 text-4xl font-bold text-slate-900">Scan and validate tickets with a cleaner front-of-house feel.</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
          The scanner is laid out like a warm operations counter instead of a hard technical terminal, while keeping the
          same validation behavior.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <TicketScanner onDecode={handleScan} />

        <div className="space-y-6">
          <div className="admin-card p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              <Keyboard size={14} />
              Manual lookup
            </div>
            <div className="space-y-3">
              <input
                value={manualCode}
                onChange={(event) => setManualCode(event.target.value)}
                placeholder="Paste ticket code or order reference"
                className="w-full rounded-[24px] border border-black/5 bg-[#fff8eb] px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
              />
              <button
                type="button"
                onClick={() => void handleScan(manualCode)}
                className="w-full rounded-full bg-[var(--pp-charcoal)] px-5 py-4 text-sm font-semibold text-white"
              >
                Validate ticket
              </button>
            </div>
          </div>

          <div className="admin-card p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              <QrCode size={14} />
              Last result
            </div>
            {result ? (
              <div
                className={`rounded-[26px] p-5 ${
                  result.type === "success" ? "bg-[#edf8f4] text-[#0f8b63]" : "bg-red-50 text-red-600"
                }`}
              >
                <div className="text-lg font-bold">{result.message}</div>
                {result.orderReference && <div className="mt-3 text-sm">Order: {result.orderReference}</div>}
                {result.eventTitle && <div className="mt-1 text-sm">Event: {result.eventTitle}</div>}
                {result.attendeeName && <div className="mt-1 text-sm">Attendee: {result.attendeeName}</div>}
                {result.status && <div className="mt-1 text-sm uppercase tracking-[0.2em]">Status: {result.status}</div>}
                {result.checkedInAt && <div className="mt-1 text-sm">Verified: {new Date(result.checkedInAt).toLocaleString()}</div>}
              </div>
            ) : (
              <p className="text-sm leading-7 text-slate-500">
                Scan a generated ticket to see validation feedback here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
