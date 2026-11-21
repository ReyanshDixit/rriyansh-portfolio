import { useEffect, useRef, useState } from "react";
import { Orbit } from "lucide-react";

const forms = [
  { name: "React", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Python", slug: "python" },
];

export function SkillParticles() {
  const [selected, setSelected] = useState<string>("react");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const form = forms.find(item => item.slug === selected);
  useEffect(() => {
    setDrawing(false);
    const el = canvas.current;
    if (!form || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let closed = false;
    let visible = false;
    let progress = 0;
    let previous = 0;
    const points: number[][] = [];
    function draw(now: number) {
      if (!ctx || !el || !visible || closed || !points.length) return;
      progress += previous ? Math.min(50, now - previous) / 1100 : 0;
      previous = now;
      const t = Math.min(1, progress);
      const ease = 1 - (1 - t) ** 3;
      ctx.clearRect(0, 0, 256, 256);
      ctx.fillStyle = "#FFFFFF";
      points.forEach(([x, y], i) => {
        const angle = i * 2.39996 + t;
        const radius = 34 + 68 * Math.abs(Math.sin(i * 0.1));
        const px = (128 + radius * Math.cos(angle)) * (1 - ease) + x * ease;
        const py = (128 + radius * Math.sin(angle)) * (1 - ease) + y * ease;
        ctx.fillRect(px, py, 2.8, 2.8);
      });
      if (t < 1) frame = requestAnimationFrame(draw);
      else setDrawing(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      cancelAnimationFrame(frame);
      if (visible && points.length && progress < 1) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);
    const image = new Image();
    image.onload = () => {
      if (closed) return;
      ctx.clearRect(0, 0, 256, 256);
      ctx.drawImage(image, 36, 36, 184, 184);
      const data = ctx.getImageData(0, 0, 256, 256).data;
      for (let y = 0; y < 256; y += 4)
        for (let x = 0; x < 256; x += 4)
          if (data[(y * 256 + x) * 4 + 3] > 127) points.push([x, y]);
      ctx.clearRect(0, 0, 256, 256);
      setDrawing(points.length > 0);
      if (visible) frame = requestAnimationFrame(draw);
    };
    image.src = `/logos/${form.slug}.svg`;
    return () => { closed = true; observer.disconnect(); cancelAnimationFrame(frame); };
  }, [form]);

  return <section className="particle-panel" aria-label="Interactive skill logos">
    <div className="particle-stage">
      {form ? <div className="particle-square">
        <img style={{ opacity: drawing ? 0 : 1 }} src={`/logos/${form.slug}.svg`} alt={form.name + " logo"} />
        <canvas style={{ opacity: drawing ? 1 : 0 }} ref={canvas} width="256" height="256" aria-hidden="true" />
      </div> : <iframe title="Cymatic particle sculpture" src="/cymatic.html" />}
    </div>
    <div className="particle-controls" role="group" aria-label="Choose a particle form">
      <button aria-label="Play Cymatic sculpture" title="Cymatic sculpture" aria-pressed={!form} onClick={() => setSelected("cymatic")}><Orbit size={19} /></button>
      {forms.map(item => <button key={item.slug} aria-label={item.name} title={item.name} aria-pressed={item.slug === selected} onClick={() => setSelected(item.slug)}>
        <img alt="" src={`/logos/${item.slug}.svg`} />
      </button>)}
    </div>
    <h2 aria-live="polite">{form?.name ?? "Cymatic sculpture"}</h2>
  </section>;
}
