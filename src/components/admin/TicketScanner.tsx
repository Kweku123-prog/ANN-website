import { Camera, RefreshCcw } from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef, useState } from "react";

export default function TicketScanner({
  onDecode,
}: {
  onDecode: (payload: string) => Promise<void>;
}) {
  const scannerId = "pulsepass-scanner";
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const scanner = new Html5Qrcode(scannerId);
    scannerRef.current = scanner;
    let mounted = true;

    Html5Qrcode.getCameras()
      .then((cameras) => {
        if (!mounted) {
          return;
        }

        if (!cameras.length) {
          setError("No camera was found on this device.");
          return;
        }

        return scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 260, height: 260 },
          },
          async (decodedText) => {
            await onDecode(decodedText);
            await scanner.stop().catch(() => undefined);
            setIsActive(false);
          },
          () => undefined
        );
      })
      .catch((scanError) => {
        setError(scanError instanceof Error ? scanError.message : "Unable to access the camera");
      });

    return () => {
      mounted = false;
      if (scannerRef.current?.isScanning) {
        void scannerRef.current.stop().catch(() => undefined);
      }
    };
  }, [isActive, onDecode]);

  return (
    <div className="admin-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Live camera</div>
          <h3 className="mt-4 text-3xl font-bold text-slate-900">QR scanner</h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setIsActive((value) => !value);
          }}
          className="pill-button rounded-full bg-[var(--pp-charcoal)] px-5 py-3 text-white"
        >
          {isActive ? <RefreshCcw size={16} /> : <Camera size={16} />}
          {isActive ? "Restart" : "Start camera"}
        </button>
      </div>

      <div id={scannerId} className="min-h-[360px] overflow-hidden rounded-[28px] border border-black/5 bg-[#fff8eb]" />

      {!isActive && (
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Start the camera to scan ticket QR payloads directly from a customer device.
        </p>
      )}

      {error && <p className="mt-4 text-sm font-semibold text-red-500">{error}</p>}
    </div>
  );
}
