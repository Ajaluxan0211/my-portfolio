export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      {/* Ambient gradient orbs */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-[120px] dark:bg-indigo-500/15" />
      <div className="absolute top-[42%] -right-32 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/10" />
      <div className="absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/8" />
    </div>
  );
}
