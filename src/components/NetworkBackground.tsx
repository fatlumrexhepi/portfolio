import { useEffect, useRef } from "react";

/**
 * Quiet network topology behind the hero.
 *
 * Idle: sparse, barely visible nodes with a few faint links, drawn once (no animation).
 * Near the pointer: nodes drift slightly towards it, temporary links fade in between them,
 * and now and then a small packet travels along one of those links. Everything eases back
 * once the pointer leaves. The animation loop only runs while something is still moving.
 *
 * Touch devices and reduced motion get the static idle drawing only.
 */

const SPACING = 96; // average distance between nodes
const KEEP = 0.62; // share of grid points that become nodes (sparse)
const BASE_LINK = SPACING * 1.15; // idle links: nearest neighbours only
const ACTIVE_LINK = SPACING * 1.7; // temporary links between activated nodes
const RADIUS = 170; // interaction radius around the pointer
const PULL = 0.14; // how far activated nodes move towards the pointer
const MAX_PULL = 16; // px
const EASE = 0.06; // per-frame easing at 60 fps
const MAX_PACKETS = 3;
const PACKET_SPEED = 0.45; // link lengths per second

// Muted blue-grey palette (slate / accent), always at low opacity.
const NODE = "148, 163, 184";
const ACCENT = "124, 180, 251";

interface Node {
  hx: number; // home position
  hy: number;
  x: number;
  y: number;
  r: number;
  a: number; // activation 0..1
}

interface Packet {
  from: number;
  to: number;
  t: number;
}

/** Small deterministic PRNG so the layout stays the same between resizes. */
function random(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
}

function buildNodes(width: number, height: number): Node[] {
  const rand = random(7);
  const nodes: Node[] = [];

  for (let y = SPACING / 2; y < height + SPACING; y += SPACING) {
    for (let x = SPACING / 2; x < width + SPACING; x += SPACING) {
      const keep = rand() < KEEP;
      const jx = (rand() - 0.5) * SPACING * 0.7;
      const jy = (rand() - 0.5) * SPACING * 0.7;
      const r = 0.8 + rand() * 0.7;
      if (!keep) continue;
      nodes.push({ hx: x + jx, hy: y + jy, x: x + jx, y: y + jy, r, a: 0 });
    }
  }
  return nodes;
}

/** All node pairs close enough to ever be linked, with their idle flag. */
function buildPairs(nodes: Node[]) {
  const pairs: { i: number; j: number; base: boolean }[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].hx - nodes[j].hx, nodes[i].hy - nodes[j].hy);
      if (d < ACTIVE_LINK) pairs.push({ i, j, base: d < BASE_LINK });
    }
  }
  return pairs;
}

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const interactive = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pairs: ReturnType<typeof buildPairs> = [];
    let packets: Packet[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = buildNodes(width, height);
      pairs = buildPairs(nodes);
      packets = [];
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.6;

      for (const { i, j, base } of pairs) {
        const a = nodes[i];
        const b = nodes[j];
        const active = Math.min(a.a, b.a);
        const alpha = (base ? 0.05 : 0) + active * 0.34;
        if (alpha < 0.01) continue;
        ctx.strokeStyle = active > 0.02 ? `rgba(${ACCENT}, ${alpha})` : `rgba(${NODE}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const n of nodes) {
        ctx.fillStyle = n.a > 0.02 ? `rgba(${ACCENT}, ${0.22 + n.a * 0.4})` : `rgba(${NODE}, 0.2)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.a * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of packets) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const fade = Math.min(a.a, b.a);
        ctx.fillStyle = `rgba(${ACCENT}, ${0.75 * fade})`;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const k = 1 - Math.pow(1 - EASE, dt * 60);
      let moving = false;

      for (const n of nodes) {
        let target = 0;
        let tx = n.hx;
        let ty = n.hy;

        if (pointer) {
          const dx = pointer.x - n.hx;
          const dy = pointer.y - n.hy;
          const d = Math.hypot(dx, dy);
          if (d < RADIUS) {
            target = (1 - d / RADIUS) ** 1.5;
            const pull = Math.min(d * PULL * target, MAX_PULL);
            tx = n.hx + (dx / (d || 1)) * pull;
            ty = n.hy + (dy / (d || 1)) * pull;
          }
        }

        n.a += (target - n.a) * k;
        n.x += (tx - n.x) * k;
        n.y += (ty - n.y) * k;

        if (Math.abs(target - n.a) > 0.002 || Math.abs(tx - n.x) > 0.05 || Math.abs(ty - n.y) > 0.05) {
          moving = true;
        }
      }

      // Occasionally send a packet along a link between two clearly active nodes.
      if (pointer && packets.length < MAX_PACKETS && Math.random() < dt * 0.9) {
        const live = pairs.filter(({ i, j }) => Math.min(nodes[i].a, nodes[j].a) > 0.35);
        if (live.length > 0) {
          const pick = live[Math.floor(Math.random() * live.length)];
          const forward = Math.random() < 0.5;
          packets.push({ from: forward ? pick.i : pick.j, to: forward ? pick.j : pick.i, t: 0 });
        }
      }

      packets = packets.filter((p) => {
        p.t += dt * PACKET_SPEED;
        return p.t < 1 && Math.min(nodes[p.from].a, nodes[p.to].a) > 0.05;
      });

      // Once everything has settled, snap exactly back to the idle state.
      if (!moving && !pointer && packets.length === 0) {
        for (const n of nodes) {
          n.a = 0;
          n.x = n.hx;
          n.y = n.hy;
        }
      }

      draw();

      if (moving || pointer || packets.length > 0) {
        frame = requestAnimationFrame(step);
      } else {
        frame = 0;
        last = 0;
      }
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      start();
    };

    const onLeave = () => {
      pointer = null;
      start();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    if (interactive) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="network-bg" aria-hidden="true" />;
}
