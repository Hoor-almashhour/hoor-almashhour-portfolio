"use client";

import { useEffect, useRef } from "react";
import { INTRO_ACTIVE_ATTR } from "@/components/intro/intro-session";
import { cn } from "@/lib/utils";

/**
 * Animated "digital rain" of binary digits, drawn on a single <canvas>.
 *
 * Look
 * - Three depth layers (far → near): smaller/slower/fainter digits behind,
 *   larger/faster/brighter ones in front, plus slowly rising "floating" digits.
 * - Stream heads can glow; trails fade out; digits flicker between 0 and 1.
 * - Colours come from CSS variables (--rain-*), so it follows the theme.
 *
 * Performance
 * - Every glyph is pre-rendered once into a tiny sprite (glow baked in), so a
 *   frame is just `drawImage` calls — no per-frame text shaping or shadowBlur.
 * - Device pixel ratio is capped, density scales with screen area, the frame
 *   rate is capped (`maxFps`) and halves on its own if a device struggles.
 * - Stops while the tab is hidden (rAF) and while the intro screen covers it.
 * - With `prefers-reduced-motion`, a single static frame is drawn instead.
 *
 * It never takes input: `pointer-events: none`, and it is aria-hidden.
 */

type BinaryRainProps = {
  className?: string;
  /** Multiplies glyph opacity (1 = default). */
  intensity?: number;
  /** Multiplies how many streams are on screen (1 = default). */
  density?: number;
  /** Fade the centre of the screen so text on top stays easy to read. */
  masked?: boolean;
  /** Pause while the intro screen (which has its own rain) covers the page. */
  yieldToIntro?: boolean;
  /**
   * Frame-rate cap. 30 suits an always-on ambient background (half the
   * CPU/battery of 60, and falling digits read smoothly at it); use 60 for
   * short, showcase moments.
   */
  maxFps?: 30 | 60;
};

type Range = readonly [number, number];

type LayerSpec = {
  /** Font size in CSS px. */
  size: number;
  /** Column width in CSS px. */
  gap: number;
  /** Fall speed in CSS px per second. */
  speed: Range;
  alpha: Range;
  /** Share of columns that hold a stream. */
  fill: number;
  /** Trail length in glyphs. */
  length: Range;
  /** Chance that a stream has a glowing head. */
  glow: number;
  /** Chance that a stream uses the secondary colour (blue in dark, green in light). */
  secondary: number;
};

const LAYERS: readonly LayerSpec[] = [
  { size: 11, gap: 15, speed: [18, 42], alpha: [0.12, 0.24], fill: 0.5, length: [10, 26], glow: 0, secondary: 0.07 },
  { size: 14, gap: 24, speed: [40, 85], alpha: [0.22, 0.38], fill: 0.42, length: [8, 22], glow: 0.3, secondary: 0.1 },
  { size: 19, gap: 48, speed: [80, 150], alpha: [0.32, 0.52], fill: 0.3, length: [6, 16], glow: 0.75, secondary: 0.12 },
];

const MAX_DPR = 1.5;

/** Sprite kinds: trail in primary colour, trail in secondary colour, glowing head. */
const PRIMARY = 0;
const SECONDARY = 1;
const HEAD = 2;

type Stream = {
  layer: number;
  x: number;
  y: number;
  speed: number;
  line: number;
  alpha: number;
  digits: Uint8Array;
  tone: number;
  glow: boolean;
};

type Floater = {
  layer: number;
  x: number;
  y: number;
  vy: number;
  sway: number;
  phase: number;
  life: number;
  maxLife: number;
  alpha: number;
  digit: number;
  glow: boolean;
};

type Palette = { primary: string; secondary: string; head: string; glow: string; opacity: number };

const rand = ([min, max]: Range) => min + Math.random() * (max - min);
const randInt = (range: Range) => Math.round(rand(range));
const bit = () => (Math.random() < 0.5 ? 0 : 1);

export function BinaryRain({
  className,
  intensity = 1,
  density = 1,
  masked = false,
  yieldToIntro = false,
  maxFps = 30,
}: BinaryRainProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let dpr = 1;
    let width = 0;
    let height = 0;
    let streams: Stream[] = [];
    let floaters: Floater[] = [];
    /** sprites[layer][kind][digit] */
    let sprites: HTMLCanvasElement[][][] = [];
    let palette = readPalette();
    let raf = 0;
    let last = 0;
    let clock = 0;
    let frameInterval = 1000 / maxFps;
    let frameCost = 0;

    function readPalette(): Palette {
      const css = getComputedStyle(canvas!);
      const get = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
      return {
        primary: get("--rain-primary", "#3dffa2"),
        secondary: get("--rain-secondary", "#5cc8ff"),
        head: get("--rain-head", "#e2fff0"),
        glow: get("--rain-glow", "rgba(61,255,162,0.95)"),
        opacity: Number.parseFloat(get("--rain-opacity", "1")) || 1,
      };
    }

    function makeSprite(char: string, px: number, color: string, glow: string | null, family: string) {
      const pad = glow ? Math.ceil(px * 0.75) : 2;
      const sprite = document.createElement("canvas");
      sprite.width = Math.ceil(px * 0.7) + pad * 2;
      sprite.height = Math.ceil(px * 1.1) + pad * 2;
      const g = sprite.getContext("2d")!;
      g.font = `500 ${px}px ${family}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = color;
      const cx = sprite.width / 2;
      const cy = sprite.height / 2;
      if (glow) {
        g.shadowColor = glow;
        g.shadowBlur = px * 0.7;
        g.fillText(char, cx, cy);
        g.shadowBlur = px * 0.25;
      }
      g.fillText(char, cx, cy);
      return sprite;
    }

    function buildSprites() {
      const family = getComputedStyle(root).getPropertyValue("--font-jetbrains").trim() || "ui-monospace";
      const font = `${family}, ui-monospace, monospace`;
      sprites = LAYERS.map((layer) => {
        const px = Math.round(layer.size * dpr);
        return [
          ["0", "1"].map((ch) => makeSprite(ch, px, palette.primary, null, font)),
          ["0", "1"].map((ch) => makeSprite(ch, px, palette.secondary, null, font)),
          ["0", "1"].map((ch) => makeSprite(ch, px, palette.head, palette.glow, font)),
        ];
      });
    }

    function spawnStream(layerIndex: number, initial: boolean): Stream {
      const layer = LAYERS[layerIndex]!;
      const gap = layer.gap * dpr;
      const columns = Math.max(1, Math.floor(width / gap));
      const line = layer.size * dpr * 1.18;
      const length = randInt(layer.length);
      const digits = new Uint8Array(length);
      for (let i = 0; i < length; i++) digits[i] = bit();
      return {
        layer: layerIndex,
        // Offset each layer by a fraction of a column so they interleave.
        x: Math.floor(Math.random() * columns) * gap + gap * (0.5 + layerIndex * 0.31),
        y: initial ? rand([-height * 0.2, height + length * line]) : -rand([0, height * 0.35]),
        speed: rand(layer.speed) * dpr,
        line,
        alpha: rand(layer.alpha),
        digits,
        tone: Math.random() < layer.secondary ? SECONDARY : PRIMARY,
        glow: Math.random() < layer.glow,
      };
    }

    function spawnFloater(initial: boolean): Floater {
      const maxLife = rand([6, 14]);
      return {
        layer: Math.random() < 0.65 ? 1 : 2,
        x: Math.random() * width,
        y: initial ? Math.random() * height : height * rand([0.3, 1.05]),
        vy: -rand([6, 18]) * dpr,
        sway: rand([4, 16]) * dpr,
        phase: Math.random() * Math.PI * 2,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        alpha: rand([0.18, 0.4]),
        digit: bit(),
        glow: Math.random() < 0.35,
      };
    }

    function seed() {
      const area = (width / dpr) * (height / dpr);
      const scale = density * (width / dpr < 640 ? 0.8 : 1);
      streams = [];
      LAYERS.forEach((layer, i) => {
        const columns = Math.ceil(width / (layer.gap * dpr));
        const count = Math.round(columns * layer.fill * scale);
        for (let n = 0; n < count; n++) streams.push(spawnStream(i, true));
      });
      const floaterCount = Math.min(140, Math.round((area / 16000) * density));
      floaters = Array.from({ length: floaterCount }, () => spawnFloater(true));
    }

    function update(dt: number) {
      clock += dt;
      for (let i = 0; i < streams.length; i++) {
        const s = streams[i]!;
        s.y += s.speed * dt;
        if (s.y - s.digits.length * s.line > height) {
          streams[i] = spawnStream(s.layer, false);
          continue;
        }
        // Flicker: digits occasionally flip between 0 and 1.
        if (Math.random() < dt * 3) {
          const k = Math.floor(Math.random() * s.digits.length);
          s.digits[k] = s.digits[k]! ^ 1;
        }
      }
      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i]!;
        f.life += dt;
        f.y += f.vy * dt;
        if (f.life >= f.maxLife || f.y < -40) floaters[i] = spawnFloater(false);
        else if (Math.random() < dt * 0.4) f.digit ^= 1;
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      if (sprites.length === 0) return;
      const strength = intensity * palette.opacity;

      for (const s of streams) {
        const set = sprites[s.layer]!;
        const trail = set[s.tone]!;
        const len = s.digits.length;
        for (let i = 0; i < len; i++) {
          const y = s.y - i * s.line;
          if (y > height + s.line) continue;
          if (y < -s.line) break;
          let sprite = trail[s.digits[i]!]!;
          let alpha: number;
          if (i === 0) {
            alpha = Math.min(1, s.alpha * 2.2 * strength);
            if (s.glow) sprite = set[HEAD]![s.digits[0]!]!;
          } else {
            const fade = 1 - i / len;
            alpha = s.alpha * fade * fade * strength;
          }
          if (alpha < 0.012) continue;
          ctx!.globalAlpha = alpha;
          ctx!.drawImage(sprite, (s.x - sprite.width / 2) | 0, (y - sprite.height / 2) | 0);
        }
      }

      for (const f of floaters) {
        const alpha = f.alpha * Math.sin((Math.PI * f.life) / f.maxLife) * strength;
        if (alpha < 0.012) continue;
        const set = sprites[f.layer]!;
        const sprite = (f.glow ? set[HEAD]! : set[PRIMARY]!)[f.digit]!;
        const x = f.x + Math.sin(f.phase + clock * 0.6) * f.sway;
        ctx!.globalAlpha = alpha;
        ctx!.drawImage(sprite, (x - sprite.width / 2) | 0, (f.y - sprite.height / 2) | 0);
      }
      ctx!.globalAlpha = 1;
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const elapsed = now - last;
      if (elapsed < frameInterval - 2) return;
      last = now;
      if (yieldToIntro && root.hasAttribute(INTRO_ACTIVE_ATTR)) return;

      const start = performance.now();
      update(Math.min(elapsed, 100) / 1000);
      draw();
      // Adaptive quality: halve the frame rate on devices that can't keep up.
      frameCost = frameCost * 0.92 + (performance.now() - start) * 0.08;
      if (frameCost > 6 && frameInterval < 1000 / 30 + 1) frameInterval = Math.min(frameInterval * 2, 1000 / 20);
    }

    function start() {
      if (raf || reducedMotion.matches || width === 0) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const w = Math.round(rect.width * nextDpr);
      const h = Math.round(rect.height * nextDpr);
      if (w === width && h === height && nextDpr === dpr) return;

      const reseed = w !== width || nextDpr !== dpr || streams.length === 0;
      dpr = nextDpr;
      width = w;
      height = h;
      canvas!.width = w;
      canvas!.height = h;
      if (w === 0 || h === 0) return;
      if (reseed) {
        buildSprites();
        seed();
      }
      if (raf) return;
      if (reducedMotion.matches) draw();
      else start();
    }

    // Debounced resize (the first measurement runs immediately).
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      if (width === 0) return resize();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });
    observer.observe(canvas);

    // Theme switch: re-read colours and rebuild the sprites.
    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      buildSprites();
      if (!raf) draw();
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Web font finished loading: re-render glyphs with it.
    let disposed = false;
    document.fonts?.ready.then(() => {
      if (disposed || width === 0) return;
      buildSprites();
      if (!raf) draw();
    });

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };
    reducedMotion.addEventListener("change", onMotionChange);

    resize();

    return () => {
      disposed = true;
      stop();
      clearTimeout(resizeTimer);
      observer.disconnect();
      themeObserver.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [intensity, density, yieldToIntro, maxFps]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-binary-rain=""
      className={cn("binary-rain", masked && "binary-rain-masked", className)}
    />
  );
}

