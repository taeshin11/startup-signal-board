type Signal = "🚀" | "⚡" | "👀";

interface Props {
  signal: Signal;
  showLabel?: boolean;
}

const signalConfig: Record<Signal, { label: string; bg: string; text: string }> = {
  "🚀": { label: "Hot", bg: "bg-purple-100", text: "text-purple-800" },
  "⚡": { label: "Watch", bg: "bg-amber-100", text: "text-amber-800" },
  "👀": { label: "Early", bg: "bg-slate-100", text: "text-slate-700" },
};

export default function SignalBadge({ signal, showLabel = true }: Props) {
  const config = signalConfig[signal] ?? signalConfig["👀"];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}
    >
      {signal} {showLabel && config.label}
    </span>
  );
}
