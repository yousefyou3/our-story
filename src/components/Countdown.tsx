"use client";

type CountdownProps = {
  days: number;
  label?: string;
};

export function Countdown({ days, label = "days to go" }: CountdownProps) {
  if (days === 0) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-xs uppercase tracking-[0.22em] text-gold-soft">
        Today
      </div>
    );
  }

  return (
    <div className="inline-flex items-baseline gap-2">
      <span className="font-serif text-3xl text-gold-soft">{days}</span>
      <span className="text-xs uppercase tracking-[0.22em] text-beige/60">{label}</span>
    </div>
  );
}
