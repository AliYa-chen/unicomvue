import { useEffect, useRef } from "react";

// React Bits Cursor Grid, adapted for the existing CSS grid. Only the 11 × 11
// cells around the pointer need to be drawn. See public/licenses/react-bits.txt.
const REACH = 5;
const CELLS = REACH * 2 + 1;
const FADE_MS = 650;

function drawCells(ctx, size, dx, dy, elapsed, pulse) {
  const progress = Math.max(0, elapsed / FADE_MS);
  const fade = (1 - progress) ** 2;
  for (let row = -REACH; row <= REACH; row++) {
    for (let col = -REACH; col <= REACH; col++) {
      const distance = Math.hypot(col - dx, row - dy);
      const t = Math.max(0, 1 - distance / 3.2);
      const glow = t * t * (3 - 2 * t);
      const wave = pulse ? Math.exp(-(((distance - progress * 5) / 0.85) ** 2)) : 0;
      const intensity = Math.max(glow * fade, wave * (1 - progress));
      if (intensity < 0.01) continue;
      const x = (col + REACH) * size;
      const y = (row + REACH) * size;
      ctx.globalAlpha = intensity * 0.075;
      ctx.fillRect(x, y, size, size);
      ctx.globalAlpha = intensity * 0.34;
      ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
    }
  }
}

export default function CursorGrid({ paused }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || paused) return;
    const host = canvas.parentElement;
    let frame = 0;
    let ctx;
    let size;
    let pointer;
    let press;

    function clear() {
      if (ctx) ctx.clearRect(0, 0, size * CELLS, size * CELLS);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      press = null;
      clear();
    }

    function draw(now) {
      frame = 0;
      clear();
      const { x, y, time, pulse } = pointer;
      if (now - time >= FADE_MS) return;
      drawCells(ctx, size, x, y, now - time, pulse);
      frame = requestAnimationFrame(draw);
    }

    function light(event, pulse) {
      if (document.hidden || event.target.closest?.('[role="dialog"], [data-glass-popup], input, [role="slider"]')) return;
      if (!frame) {
        ctx ??= canvas.getContext("2d");
        if (!ctx) return;
        size = parseFloat(getComputedStyle(host).backgroundSize);
        if (!Number.isFinite(size) || size <= 0) return;
        const side = Math.round(size * CELLS * Math.min(2, window.devicePixelRatio || 1));
        if (canvas.width !== side) canvas.width = canvas.height = side;
        const scale = side / (size * CELLS);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.fillStyle = ctx.strokeStyle = getComputedStyle(canvas).color;
        frame = requestAnimationFrame(draw);
      }
      // The static background is centred on the viewport, including partial cells.
      const x = (event.clientX - host.clientWidth / 2) / size;
      const y = (event.clientY - host.clientHeight / 2) / size;
      const col = Math.round(x);
      const row = Math.round(y);
      canvas.style.translate = `${col * size}px ${row * size}px`;
      pointer = { x: x - col, y: y - row, time: performance.now(), pulse };
    }

    function move(event) {
      if (event.pointerType === "mouse" && !event.buttons) light(event, false);
    }

    function down(event) {
      press = event.isPrimary && event.button === 0
        ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
    }

    function up(event) {
      if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) <= 8) {
        light(event, true);
      }
      press = null;
    }

    const listeners = { pointermove: move, pointerdown: down, pointerup: up, pointercancel: stop, resize: stop, blur: stop };
    for (const [type, listener] of Object.entries(listeners)) window.addEventListener(type, listener, { passive: true });
    document.addEventListener("visibilitychange", stop);
    return () => {
      stop();
      for (const [type, listener] of Object.entries(listeners)) window.removeEventListener(type, listener);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [paused]);

  return (
    <canvas
      ref={ref}
      data-glass-skip=""
      className="absolute top-1/2 left-1/2 text-[var(--app-accent-500)] dark:text-[var(--app-accent-400)]"
      style={{ width: `calc(${CELLS} * var(--grid-size))`, maxWidth: "none", transform: "translate(-50%, -50%)" }}
    />
  );
}
