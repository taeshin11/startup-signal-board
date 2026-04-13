interface Props {
  valuation: number;
}

export default function UnicornBadge({ valuation }: Props) {
  if (valuation < 1000) return null;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
      🦄 Unicorn
    </span>
  );
}
