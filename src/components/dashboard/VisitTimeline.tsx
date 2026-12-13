import { Check, CircleOff } from "lucide-react";

const stages = ["pending", "confirmed", "completed"] as const;

export function VisitTimeline({
  status,
}: {
  status: (typeof stages)[number] | "cancelled";
}) {
  if (status === "cancelled")
    return (
      <p className="flex gap-2 items-center text-sm">
        <CircleOff size={16} /> Visit cancelled
      </p>
    );
  const current = stages.indexOf(status);
  return (
    <ol aria-label="Visit progress" className="flex justify-between gap-1 py-3">
      {["Requested", "Confirmed", "Completed"].map((label, index) => (
        <li
          key={label}
          aria-current={index === current ? "step" : undefined}
          className={
            "flex-1 border-t-2 pt-2 text-xs font-semibold sm:text-sm " +
            (index <= current
              ? "border-sky-500 text-sky-800 dark:text-sky-300"
              : "border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400")
          }
        >
          {index < current && <Check className="inline" size={14} />} {label}
        </li>
      ))}
    </ol>
  );
}
