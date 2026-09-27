export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div
        className="absolute top-[10%] left-[5%] h-[320px] w-[320px] rounded-full blur-[100px] opacity-20"
        style={{ background: "radial-gradient(circle, rgb(230 172 172), transparent 70%)" }}
      />

      <div
        className="absolute bottom-[20%] right-[10%] h-[360px] w-[360px] rounded-full blur-[110px] opacity-15"
        style={{ background: "radial-gradient(circle, rgb(153 194 255), transparent 70%)" }}
      />

      <div
        className="absolute top-[40%] right-[30%] h-[240px] w-[240px] rounded-full blur-[90px] opacity-10"
        style={{ background: "radial-gradient(circle, rgb(69 17 17), transparent 70%)" }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,248,247,.15) 0%, rgb(255 248 247) 92%), linear-gradient(to top, rgba(255,248,247,.1) 0%, rgb(255 248 247) 92%)",
        }}
      />
    </div>
  );
}
