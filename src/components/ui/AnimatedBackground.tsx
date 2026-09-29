export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div
        className="absolute top-[10%] left-[5%] h-[320px] w-[320px] rounded-full blur-[100px] opacity-20"
        style={{ background: "radial-gradient(circle, rgb(var(--text-primary) / 0.08), transparent 70%)" }}
      />

      <div
        className="absolute bottom-[20%] right-[10%] h-[360px] w-[360px] rounded-full blur-[110px] opacity-15"
        style={{ background: "radial-gradient(circle, rgb(var(--text-primary) / 0.06), transparent 70%)" }}
      />

      <div
        className="absolute top-[40%] right-[30%] h-[240px] w-[240px] rounded-full blur-[90px] opacity-10"
        style={{ background: "radial-gradient(circle, rgb(var(--text-primary) / 0.05), transparent 70%)" }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--bg) / 0.15) 0%, rgb(var(--bg)) 92%), linear-gradient(to top, rgb(var(--bg) / 0.1) 0%, rgb(var(--bg)) 92%)",
        }}
      />
    </div>
  );
}
