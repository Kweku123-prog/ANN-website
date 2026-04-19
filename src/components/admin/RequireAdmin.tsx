import type { PropsWithChildren } from "react";
import { Ticket } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

export default function RequireAdmin({ children }: PropsWithChildren) {
  const { admin, isBootstrapping } = useAdminAuth();
  const location = useLocation();

  if (isBootstrapping) {
    return (
      <div className="admin-page flex min-h-screen items-center justify-center px-4">
        <div className="admin-card w-full max-w-2xl overflow-hidden text-center">
          <div className="h-4 bg-gradient-to-r from-[#f4a43b] via-[#ffbe55] to-[#f08932]" />
          <div className="px-8 py-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#fff1d6] text-[#f08932]">
              <Ticket size={26} />
            </div>
            <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Organizer access</div>
            <h1 className="mt-5 text-4xl font-bold text-slate-900">Opening the admin workspace</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
              Restoring your admin session and preparing the ticketing dashboard.
            </p>
            <div className="mx-auto mt-8 h-12 w-12 animate-spin rounded-full border-4 border-[#f4a43b] border-t-transparent" />
          </div>
        </div>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
