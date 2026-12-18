import React from "react";
import { LoaderCircle, Inbox, ChevronLeft, ChevronRight } from "lucide-react";
export const Loading = () => (
  <div className="flex justify-center p-10">
    <LoaderCircle className="animate-spin text-blue-600" />
  </div>
);
export const Empty = ({ text = "No records found" }) => (
  <div className="card text-center text-slate-500">
    <Inbox className="mx-auto mb-2" />
    {text}
  </div>
);
export const Badge = ({ status }) => (
  <span
    className={`rounded-full px-2.5 py-1 text-xs font-medium ${status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}
  >
    {status}
  </span>
);
export function Pagination({ meta, onChange }) {
  if (!meta || meta.totalPages < 2) return null;
  return (
    <div className="mt-4 flex items-center justify-end gap-3 text-sm">
      Page {meta.page} of {meta.totalPages}
      <button
        className="btn-secondary p-2"
        disabled={meta.page === 1}
        onClick={() => onChange(meta.page - 1)}
      >
        <ChevronLeft size={16} />
      </button>
      <button
        className="btn-secondary p-2"
        disabled={meta.page === meta.totalPages}
        onClick={() => onChange(meta.page + 1)}
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
