export default function Background() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-48 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-secondary/10 blur-[140px]" />
      <div className="absolute -bottom-24 -left-32 h-[360px] w-[360px] rounded-full bg-primary-container/10 blur-[120px]" />
    </div>
  );
}
