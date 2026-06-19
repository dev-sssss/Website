export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-12">
        {row.map((it, i) => (
          <span key={i} className="font-display tracking-[0.2em] text-lg md:text-xl text-muted-foreground whitespace-nowrap">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
