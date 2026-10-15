// A periodic-table tile, after the "Hs B Se" HSBSE merch design.
// Sized in em: the tile is 1em wide, so set its size with a font-size class (e.g. text-[96px]).
export function ElementTile({
  symbol,
  number,
  name,
  className = "",
}: {
  symbol: string;
  number: number;
  name: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex aspect-square w-[1em] flex-col justify-between rounded-[0.14em] border border-gold/40 bg-ink-2 p-[0.08em] shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_20px_40px_rgb(0_0_0/0.45)] ${className}`}
    >
      <span className="font-mono text-[0.13em] leading-none text-muted">{number}</span>
      <span className="display logo-shadow text-center text-[0.44em] leading-none">{symbol}</span>
      <span className="truncate text-center font-mono text-[0.1em] leading-none text-muted">{name}</span>
    </div>
  );
}
