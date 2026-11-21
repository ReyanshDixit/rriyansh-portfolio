import { useEffect, useRef, useState } from "react";

const forms = [
  { name: "Python", slug: "python", label: "Python" },
  { name: "Machine Learning", slug: "scikitlearn", label: "ML" },
  { name: "Deep Learning", slug: "pytorch", label: "DL" },
  { name: "Computer Vision", slug: "opencv", label: "Computer Vision" },
  { name: "Natural Language Processing", slug: "huggingface", label: "NLP" },
  { name: "React", slug: "react", label: "React" },
  { name: "TypeScript", slug: "typescript", label: "TypeScript" },
];

export function SkillParticles() {
  const [index, setIndex] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const form = forms[index];

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % forms.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setDrawing(false);
    const el = canvas.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let closed = false;
    let visible = false;
    let progress = 0;
    let previous = 0;
    const points: number[][] = [];

    const draw = (now: number) => {
      if (closed || !visible || !points.length) return;
      progress += previous ? Math.min(50, now - previous) / 1050 : 0;
      previous = now;
      const t = Math.min(1, progress);
      const ease = 1 - (1 - t) ** 3;
      ctx.clearRect(0, 0, 256, 256);
      ctx.fillStyle = "#FFFFFF";
      points.forEach(([x, y], pointIndex) => {
        const angle = pointIndex * 2.39996 + t * 0.55;
        const radius = 34 + 68 * Math.abs(Math.sin(pointIndex * 0.1));
        const px = (128 + radius * Math.cos(angle)) * (1 - ease) + x * ease;
        const py = (128 + radius * Math.sin(angle)) * (1 - ease) + y * ease;
        ctx.fillRect(px, py, 2.8, 2.8);
      });
      if (t < 1) frame = requestAnimationFrame(draw);
      else setDrawing(false);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      cancelAnimationFrame(frame);
      if (visible && points.length) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);

    const image = new Image();
    image.onload = () => {
      if (closed) return;
      ctx.clearRect(0, 0, 256, 256);
      ctx.drawImage(image, 36, 36, 184, 184);
      const data = ctx.getImageData(0, 0, 256, 256).data;
      for (let y = 0; y < 256; y += 4) {
        for (let x = 0; x < 256; x += 4) {
          if (data[(y * 256 + x) * 4 + 3] > 127) points.push([x, y]);
        }
      }
      ctx.clearRect(0, 0, 256, 256);
      setDrawing(points.length > 0);
      if (visible) frame = requestAnimationFrame(draw);
    };
    image.src = `/logos/${form.slug}.svg`;

    return () => {
      closed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [form]);

  return (
    <section className="particle-panel" aria-label="Automatically cycling skill particle animation">
      <div className="particle-stage">
        <div className="particle-square">
          <img style={{ opacity: drawing ? 0 : 1 }} src={`/logos/${form.slug}.svg`} alt={`${form.name} logo`} />
          <canvas style={{ opacity: drawing ? 1 : 0 }} ref={canvas} width="256" height="256" aria-hidden="true" />
        </div>
      </div>
      <div className="particle-progress" aria-hidden="true">
        {forms.map((item, itemIndex) => <span key={item.slug} className={itemIndex === index ? "is-active" : ""} />)}
      </div>
      <h2 aria-live="polite">{form.name}</h2>
      <p className="particle-caption">{form.label} · cycling through the tools I use to build.</p>
    </section>
  );
}
