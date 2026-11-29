"use client";

import { useEffect, useRef, useState } from "react";

const shapes = ["●", "◆", "✦", "◐", "■", "✳"];

export function GravityLab() {
  const bounds = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState(() => shapes.map((_, i) => ({ x: 12 + (i % 3) * 29, y: 15 + Math.floor(i / 3) * 43 })));
  const dragging = useRef<number | null>(null);
  const [held, setHeld] = useState<number | null>(null);
  function release(i: number) {
    dragging.current = null; setHeld(null);
    setPositions(current => current.map((p, n) => n === i ? { ...p, y: 82 } : p));
  }
  function move(clientX: number, clientY: number) {
    if (dragging.current === null || !bounds.current) return;
    const box = bounds.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((clientX - box.left) / box.width) * 100));
    const y = Math.max(8, Math.min(92, ((clientY - box.top) / box.height) * 100));
    setPositions(current => current.map((p, i) => i === dragging.current ? { x, y } : p));
  }
  return <section className="experiment gravity-lab" aria-labelledby="gravity-title">
    <div className="exp-top"><span>EXPERIMENT 04</span><span>DRAG A SHAPE</span></div>
    <div className="gravity-stage" ref={bounds} onPointerMove={e => move(e.clientX, e.clientY)}>
      {shapes.map((shape, i) => <button key={i} className={`gravity-shape gravity-shape-${i}${held === i ? " held" : ""}`} style={{ left: `${positions[i].x}%`, top: `${positions[i].y}%` }} aria-label={`Move shape ${i + 1}`} onPointerDown={e => { dragging.current = i; setHeld(i); e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={e => move(e.clientX, e.clientY)} onPointerUp={() => release(i)} onPointerCancel={() => release(i)} onKeyDown={e => { const delta = e.shiftKey ? 10 : 3; const change = { ArrowLeft: [-delta, 0], ArrowRight: [delta, 0], ArrowUp: [0, -delta], ArrowDown: [0, delta] }[e.key] as [number, number] | undefined; if (!change) return; e.preventDefault(); setPositions(current => current.map((p, n) => n === i ? { x: Math.max(5, Math.min(95, p.x + change[0])), y: Math.max(8, Math.min(92, p.y + change[1])) } : p)); }}> {shape}</button>)}
    </div>
    <div className="exp-bottom"><div><h3 id="gravity-title">Gravity study</h3><p>Move forms with a pointer, touch, or arrow keys. Shift moves faster. Pointer Events / React.</p></div><button className="text-button" onClick={() => setPositions(shapes.map((_, i) => ({ x: 12 + (i % 3) * 29, y: 15 + Math.floor(i / 3) * 43 })))}>Reset arrangement</button></div>
  </section>;
}

function drawArt(canvas: HTMLCanvasElement, density: number, spread: number, pointer: { x: number; y: number }) {
  const ctx = canvas.getContext("2d"); if (!ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth, height = canvas.clientHeight;
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.scale(ratio, ratio); ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#222222";
  const count = density * 12;
  for (let i = 0; i < count; i++) {
    const angle = i * 2.39996 + pointer.x * 1.4;
    const radius = Math.sqrt(i / count) * Math.min(width, height) * spread * .46;
    const wave = Math.sin(angle * 4 + pointer.y * 8) * 14;
    const x = width / 2 + Math.cos(angle) * (radius + wave);
    const y = height / 2 + Math.sin(angle) * (radius + wave);
    const size = 1.5 + (i % 7) * .45;
    ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
  }
}

export function GenerativeArt() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [density, setDensity] = useState(18);
  const [spread, setSpread] = useState(1);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  useEffect(() => { if (!canvas.current) return; const node = canvas.current; const render = () => drawArt(node, density, spread, pointer); render(); const observer = new ResizeObserver(render); observer.observe(node); return () => observer.disconnect(); }, [density, spread, pointer]);
  return <section className="experiment generative-lab" aria-labelledby="generative-title">
    <div className="exp-top"><span>EXPERIMENT 05</span><span>MOVE / ADJUST / REGENERATE</span></div>
    <canvas ref={canvas} className="generative-canvas" aria-label="Procedural field of dots" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setPointer({ x: (e.clientX - r.left) / r.width - .5, y: (e.clientY - r.top) / r.height - .5 }); }} onPointerLeave={() => setPointer({ x: 0, y: 0 })}/>
    <div className="exp-bottom generative-bottom"><div><h3 id="generative-title">Generative art</h3><p>A seeded field of dots responds to your hand. Canvas / procedural drawing.</p></div><div className="generative-controls"><label>Density <input type="range" min="6" max="32" value={density} onChange={e => setDensity(Number(e.target.value))}/></label><label>Spread <input type="range" min="0.5" max="1.5" step="0.1" value={spread} onChange={e => setSpread(Number(e.target.value))}/></label></div></div>
  </section>;
}

export function KineticType() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => { const update = () => { if (!section.current) return; const r = section.current.getBoundingClientRect(); setProgress(Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height)))); }; update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); }; }, []);
  return <section ref={section} className="experiment kinetic-lab" aria-labelledby="kinetic-title"><div className="exp-top"><span>EXPERIMENT 06</span><span>SCROLL TO COMPOSE</span></div><div className="kinetic-stage" aria-hidden="true"><span style={{ transform: `translateX(${(progress - .5) * 70}%)` }}>ALWAYS</span><span style={{ transform: `translateX(${(.5 - progress) * 75}%)` }}>BECOMING</span><i style={{ transform: `rotate(${progress * 180}deg)` }}>✳</i></div><div className="exp-bottom"><div><h3 id="kinetic-title">Kinetic typography</h3><p>A composition shaped by page position. Scroll / CSS transforms.</p></div><span className="kinetic-progress mono">{Math.round(progress * 100)}%</span></div></section>;
}
