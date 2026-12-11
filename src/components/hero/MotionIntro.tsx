import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowRight, Braces, Cable, CircleCheck, Code2, FileSearch, Github, Layers3, Orbit, Pause, Play, RotateCcw, Search, Sparkles, Volume2, VolumeX, Workflow } from "lucide-react";
import "./motion-intro.css";

const cue = [0, 4.8, 10, 15.4, 21, 28.5, 35.5, 41.2, 47.5] as const;
const end = cue[cue.length - 1];
const chapter = ["The hook", "The problem", "Meet Reyansh", "The toolkit", "AI projects", "Motion web", "The workflow", "The portfolio"];
const captions = [
  "What happens when AI stops being a demo and starts doing useful work?",
  "Think documents you can actually search, APIs an assistant can use, and workflows with fewer manual steps.",
  "I’m Reyansh Dixit, an AI engineer and full-stack developer based in Faridabad, India.",
  "I work across the stack, from Python and TypeScript to React interfaces and the infrastructure behind them.",
  "Explore Reso Agent, the API to MCP Generator, and Hybrid RAG with Reranking. Each one tackles a different problem.",
  "On the web, I use motion to make interactions easier to follow, from the first scroll to the smallest detail.",
  "My approach is simple: make it useful, show how it works, and let people explore the details.",
  "See the projects, read how I built them, or get in touch. Welcome to my portfolio.",
];

const cases = [
  { name: "ResoAgent", desc: "Ask PDFs questions and inspect the cited pages.", logo: "/logos/reso.svg", chip: "DOCUMENT AI" },
  { name: "API to MCP", desc: "Turn REST endpoints into callable AI tools.", logo: "/logos/api-to-mcp.svg", chip: "DEVTOOLS" },
  { name: "Hybrid RAG", desc: "Combine keyword and semantic search, then rerank.", icon: Search, chip: "RETRIEVAL" },
  { name: "Local RAG", desc: "Visualize a local document retrieval pipeline.", logo: "/logos/rag-visualizer.svg", chip: "LOCAL AI" },
];

function Brand() {
  return <img className="rd-motion-brand" src="/reyansh-r.webp" alt="" width="48" height="48" />;
}

export function MotionIntro() {
  const [scene, setScene] = useState(0);
  const [mode, setMode] = useState<"playing" | "paused" | "done">("playing");
  const [audible, setAudible] = useState(false);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [audioError, setAudioError] = useState(false);
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLAudioElement>(null);
  const elapsed = useRef(0);
  const wantsSound = useRef(false);
  const currentScene = useRef(0);
  const playing = mode === "playing" && inView && documentVisible && !reduced;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(query.matches);
    const visibility = () => setDocumentVisible(!document.hidden);
    query.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.35), { threshold: [0, 0.35] });
    if (section.current) observer.observe(section.current);
    return () => {
      query.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);

  function resetTimeline() {
    elapsed.current = 0;
    currentScene.current = 0;
    section.current?.style.setProperty("--rd-progress", "0");
    setScene(0);
    if (media.current) media.current.currentTime = 0;
  }

  function playAudio() {
    const player = media.current;
    if (!player) return;
    player.play().catch(error => {
      if (error.name === "AbortError" || !wantsSound.current || document.hidden) return;
      wantsSound.current = false;
      setAudible(false);
      setAudioError(true);
    });
  }

  function toggleSound() {
    if (wantsSound.current) {
      wantsSound.current = false;
      media.current?.pause();
      setAudible(false);
      return;
    }
    resetTimeline();
    setAudioError(false);
    wantsSound.current = true;
    setAudible(true);
    setMode("playing");
    playAudio();
  }

  function togglePlayback() {
    if (mode === "playing") {
      media.current?.pause();
      setMode("paused");
      return;
    }
    if (mode === "done") resetTimeline();
    if (wantsSound.current) playAudio();
    setMode("playing");
  }

  useEffect(() => {
    const player = media.current;
    if (!playing) {
      player?.pause();
      return;
    }
    let frame = 0;
    let previous = performance.now();
    if (audible && player?.paused) {
      player.play().catch(error => {
        if (error.name === "AbortError" || !wantsSound.current) return;
        wantsSound.current = false;
        setAudible(false);
        setAudioError(true);
      });
    }
    const tick = (now: number) => {
      const dt = Math.max(0, (now - previous) / 1000);
      previous = now;
      const hasAudioClock = wantsSound.current && player && !player.error && !player.ended;
      elapsed.current = Math.min(end, hasAudioClock ? player.currentTime : elapsed.current + dt);
      const index = cue.findIndex(time => time > elapsed.current) - 1;
      const next = index < 0 ? chapter.length - 1 : index;
      if (next !== currentScene.current) {
        currentScene.current = next;
        setScene(next);
      }
      section.current?.style.setProperty("--rd-progress", String(elapsed.current / end));
      if (elapsed.current >= end) {
        player?.pause();
        setMode("done");
      } else {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, audible]);

  useEffect(() => {
    const player = media.current;
    return () => player?.pause();
  }, []);

  const active = reduced ? 0 : scene;
  const axes = [
    { label: "Python", mark: "python" },
    { label: "React", mark: "react" },
    { label: "TypeScript", mark: "typescript" },
    { label: "Cloudflare", mark: "cloudflare" },
  ];

  return (
    <section id="motion-intro" className="rd-motion" data-scene={active + 1} data-playing={playing} ref={section} aria-label="Reyansh Dixit motion introduction">
      <audio ref={media} preload="none" src="/media/portfolio-intro-narration.mp3" onError={() => {
        if (!wantsSound.current) return;
        wantsSound.current = false;
        setAudible(false);
        setAudioError(true);
      }} />
      <div className="rd-motion-top">
        <div className="rd-motion-id"><Brand /><span>REYANSH DIXIT</span></div>
        <span className="rd-motion-chapter"><span aria-hidden="true">0{active + 1} / 08</span> <span>{chapter[active]}</span></span>
      </div>

      <div className="rd-motion-stage">
        <div className="rd-motion-scene rd-motion-hook" data-active={active === 0} aria-hidden={active !== 0}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Sparkles /> AI × FULL STACK</span>
            <h2>AI that does<br /><em>useful work.</em></h2>
            <p>I’m Reyansh Dixit. I build AI tools and websites people can actually use.</p>
          </div>
          <div className="rd-motion-hook-art" aria-hidden="true"><span /><span /><span /><i /></div>
        </div>

        <div className="rd-motion-scene" data-active={active === 1} aria-hidden={active !== 1}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Workflow /> THE STARTING POINT</span>
            <h2>Less manual<br /><em>work.</em></h2>
            <p>Start with the things that slow people down.</p>
          </div>
          <div className="rd-motion-deck rd-motion-messages">
            <div className="rd-motion-glass" style={{ "--rd-step": 0 } as CSSProperties}><FileSearch /><span><b>Find the right passage</b><small>Search documents and see where the answer came from.</small></span></div>
            <div className="rd-motion-glass" style={{ "--rd-step": 1 } as CSSProperties}><Cable /><span><b>Make an API usable by AI</b><small>Give an assistant a tool with a clear schema.</small></span></div>
            <div className="rd-motion-glass" style={{ "--rd-step": 2 } as CSSProperties}><Braces /><span><b>Remove repetitive steps</b><small>Turn unstructured input into something actionable.</small></span></div>
          </div>
        </div>

        <div className="rd-motion-scene" data-active={active === 2} aria-hidden={active !== 2}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Sparkles /> FARIDABAD, INDIA</span>
            <h2>Reyansh<br /><em>Dixit.</em></h2>
            <p>AI engineer and full-stack developer.</p>
          </div>
          <div className="rd-motion-profile rd-motion-glass">
            <img src="/media/reyansh-portrait.webp" alt="Reyansh Dixit" width="220" height="220" />
            <div><span className="rd-motion-kicker">INDEPENDENT DEVELOPER</span><b>AI systems.<br />Web experiences.</b><small>iamreyansh.online</small></div>
          </div>
        </div>

        <div className="rd-motion-scene" data-active={active === 3} aria-hidden={active !== 3}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Orbit /> THE TOOLKIT</span>
            <h2>Built across<br /><em>the stack.</em></h2>
            <p>From backend services to the interface you use.</p>
          </div>
          <div className="rd-motion-orbit">
            <div className="rd-motion-rings" aria-hidden="true" />
            <span className="rd-motion-orbit-center" aria-hidden="true"><Code2 /></span>
            {axes.map(({ label, mark }, i) => <span className={`rd-motion-orbit-node rd-motion-orbit-${i}`} key={mark}><img src={`/logos/${mark}.svg`} width="24" height="24" alt="" />{label}</span>)}
          </div>
        </div>

        <div className="rd-motion-scene" data-active={active === 4} aria-hidden={active !== 4}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Layers3 /> SELECTED PROJECTS</span>
            <h2>Ideas into<br /><em>working tools.</em></h2>
          </div>
          <div className="rd-motion-deck rd-motion-projects">
            {cases.map(({ name, desc, logo, icon: Icon, chip }, i) => <div className="rd-motion-glass" key={name} style={{ "--rd-step": i } as CSSProperties}>
              {logo ? <img src={logo} alt="" width="32" height="32" /> : Icon && <Icon />}
              <span><b>{name}</b><small>{desc}</small></span><span className="rd-motion-chip">{chip}</span>
            </div>)}
          </div>
        </div>

        <div className="rd-motion-scene" data-active={active === 5} aria-hidden={active !== 5}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Sparkles /> INTERACTION DESIGN</span>
            <h2>Web in<br /><em>motion.</em></h2>
            <p>Typography, scroll choreography and responsive project previews.</p>
          </div>
          <div className="rd-motion-window rd-motion-glass" aria-hidden="true">
            <div className="rd-motion-window-top"><span>● ● ●</span><span>iamreyansh.online</span></div>
            <div className="rd-motion-window-layout"><span><i /><i /><i /></span><div><b>Motion<br />web.</b><ArrowDownRight /></div></div>
            <div className="rd-motion-window-film"><img src="/logos/reso.svg" alt="" /><img src="/logos/api-to-mcp.svg" alt="" /><img src="/logos/rag-visualizer.svg" alt="" /></div>
          </div>
        </div>

        <div className="rd-motion-scene" data-active={active === 6} aria-hidden={active !== 6}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Code2 /> UNDER THE HOOD</span>
            <h2>Show how<br /><em>it works.</em></h2>
            <p>From invoice fields to structured JSON, and from retrieved passages to cited answers.</p>
          </div>
          <div className="rd-motion-deck rd-motion-messages">
            <div className="rd-motion-glass"><FileSearch /><span><b>Extract</b><small>Start with the source.</small></span></div>
            <div className="rd-motion-glass"><Workflow /><span><b>Transform</b><small>Make each step visible.</small></span></div>
            <div className="rd-motion-glass"><CircleCheck /><span><b>Verify</b><small>Inspect the result.</small></span></div>
          </div>
        </div>

        <div className="rd-motion-scene rd-motion-finale" data-active={active === 7} aria-hidden={active !== 7}>
          <div className="rd-motion-copy">
            <span className="rd-motion-kicker"><Brand /> REYANSH DIXIT</span>
            <h2>Explore the<br /><em>portfolio.</em></h2>
            <p>See the projects, read how I built them, or get in touch.</p>
          </div>
          <div className="rd-motion-finale-links">
            <a href="#projects" tabIndex={active === 7 ? 0 : -1}>View projects <ArrowRight /></a>
            <a href="https://github.com/rriyansh" tabIndex={active === 7 ? 0 : -1}><Github /> GitHub</a>
          </div>
        </div>
      </div>

      <div className="rd-motion-bottom">
        {audible && !reduced && <p className="rd-motion-caption">{captions[active]}</p>}
        {audioError && <p className="rd-motion-caption" role="status">Narration couldn’t play. The intro continues without sound.</p>}
        <div className="rd-motion-track" aria-hidden="true"><span /></div>
        <div className="rd-motion-controls">
          {!reduced && <div>
            <button type="button" onClick={togglePlayback} aria-label={mode === "playing" ? "Pause intro" : mode === "done" ? "Replay intro" : "Play intro"} title={mode === "playing" ? "Pause intro" : mode === "done" ? "Replay intro" : "Play intro"}>{mode === "playing" ? <Pause /> : mode === "done" ? <RotateCcw /> : <Play />}</button>
            <button type="button" onClick={toggleSound} aria-label={audible ? "Mute narration" : "Play narration from the start"} title={audible ? "Mute narration" : "Play narration from the start"}>{audible ? <Volume2 /> : <VolumeX />}</button>
          </div>}
          <a href="#home" onClick={() => { media.current?.pause(); setMode("paused"); }}>Continue to portfolio <ArrowDown /></a>
        </div>
      </div>
    </section>
  );
}
