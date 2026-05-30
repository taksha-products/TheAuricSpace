type BadgeColor = "gold" | "dark" | "grey";

type BadgeProps = {
  label: string;
  color?: BadgeColor;
  className?: string;
};

const colorClasses: Record<BadgeColor, string> = {
  gold: "bg-auric-gold/10 text-auric-gold border-auric-gold/30",
  dark: "bg-deep-black text-auric-gold border-deep-black",
  grey: "bg-mist-grey/30 text-deep-black/70 border-mist-grey/60",
};

export default function Badge({
  label,
  color = "gold",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${colorClasses[color]} ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}
