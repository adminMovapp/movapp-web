// src/utils/liquidDrag.ts
//
// Carrusel "Liquid Drag": port a TypeScript sin dependencias del componente
// LiquidDrag de React Bits (github.com/DavidHDev/react-bits,
// src/content/Components/LiquidDrag). Mismo shader WebGL2 y misma física
// (arrastre con inercia, "flick", tween con momentum); sin React para no
// cargar su runtime en una página estática. Cambios respecto al original:
//  - Fotos (no productos recortados): esquinas redondeadas (`radius` por
//    item), `titleY`/`imageY` para mover verticalmente nombre y foto (el
//    original los fija en 0.205 / 0.59) y `narrow` (tamaños/posiciones
//    propios cuando el carrusel es angosto, móvil).
//  - Sin fallback HTML propio: si no hay WebGL2, mountLiquidDrag() devuelve
//    null y quien lo monta deja visible su versión estática.
//  - La primera carga de texturas/imágenes se difiere hasta que el carrusel
//    está cerca del viewport (start()).
// Uso: src/components/ui/LiquidDrag.astro.

export interface LiquidDragItem {
   title: string;
   image: string;
   alt?: string;
   background?: string;
   color?: string;
   imageScale?: number;
   /** Radio de esquinas de la foto, fracción del lado menor (0 = recto). */
   radius?: number;
}

export interface LiquidDragOptions {
   draggable: boolean;
   rotateImages: boolean;
   loop: boolean;
   duration: number;
   dragSensitivity: number;
   distortion: number;
   dispersion: number;
   shine: number;
   titleSize: number;
   imageSize: number;
   /** Centro vertical del título y de la foto (0 = arriba, 1 = abajo). */
   titleY: number;
   imageY: number;
   /** Valores cuando el carrusel es angosto (aspecto < 1.25, móvil). */
   narrow?: Partial<Pick<LiquidDragOptions, 'imageSize' | 'titleSize' | 'titleY' | 'imageY'>>;
   fontFamily: string;
   fontWeight: number | string;
   maxDpr: number;
}

export const LIQUID_DRAG_DEFAULTS: LiquidDragOptions = {
   draggable: true,
   rotateImages: false,
   loop: true,
   duration: 0.85,
   dragSensitivity: 1,
   distortion: 1,
   dispersion: 1,
   shine: 1,
   titleSize: 1,
   imageSize: 1,
   titleY: 0.205,
   imageY: 0.59,
   fontFamily: 'Helvetica Neue, Arial, sans-serif',
   fontWeight: 500,
   maxDpr: 2,
};

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D titleA, titleB, imageA, imageB;
uniform vec3 bgA, bgB;
uniform vec2 sizes;
uniform bool rotateImages;
uniform vec3 layoutA, layoutB;
uniform vec3 effects;
uniform vec2 positions;
uniform float aspect, progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec3 layer(sampler2D tex, vec2 p, float split, vec3 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) return c.rgb + base * (1.0 - c.a);
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  return vec3(r.r, c.g, b.b) + base * (1.0 - vec3(r.a, c.a, b.a));
}

vec3 slide(vec2 p, float offset, vec3 bg, sampler2D title, sampler2D product, vec3 metrics, float split) {
  float scale = min(1.0, aspect / 1.9);
  float unit = min(1.0, aspect * 0.8);
  vec2 light = (p - vec2(0.5 - offset * 0.2, 0.30)) * vec2(aspect, 1.0);
  vec3 color = bg + 0.094 * exp(-2.55 * dot(light, light));

  vec2 t = (p - vec2(0.5 - offset * 0.2422, positions.x + 0.05 * (1.0 - scale) + 0.084 * abs(offset))) * vec2(aspect, 1.0);
  t.y += 0.07 * offset * t.x;
  float textWidth = min(0.26 * scale * metrics.x, 0.82 * aspect) * sizes.x;
  vec2 q = t / max(0.001, textWidth) * vec2(1.0, metrics.y) + 0.5;
  color = layer(title, q, split / max(0.001, textWidth), color);

  vec2 i = (p - vec2(0.5 - offset * 0.26, positions.y + 0.02 * (1.0 - scale))) * vec2(aspect, 1.0);
  if (rotateImages) {
    float a = offset * 0.52;
    i = mat2(cos(a), -0.74 * sin(a), 1.35 * sin(a), cos(a)) * i;
  }
  float side = max(0.001, 1.094 * unit * sizes.y * metrics.z);
  return layer(product, i / side + 0.5, split / side, color);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);
  vec3 color;
  if (mixEdge < 1.0) color = slide(p, progress, bgA, titleA, imageA, layoutA, split);
  if (mixEdge > 0.0) {
    vec3 other = slide(p, progress - 1.0, bgB, titleB, imageB, layoutB, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }
  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * effects.z * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  fragColor = vec4(color, 1.0);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function makeProgram(gl: WebGL2RenderingContext) {
   const program = gl.createProgram();
   if (!program) return null;
   for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
   ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
   }
   gl.linkProgram(program);
   if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
   }
   gl.useProgram(program);
   return program;
}

interface Entry {
   title: WebGLTexture | null;
   product: WebGLTexture | null;
   image: HTMLImageElement;
   bg: number[];
   metrics: number[];
   ready: boolean;
}

interface Renderer {
   resetFont(): void;
   draw(position: number, speed: number, y: number, options: LiquidDragOptions, at: (n: number) => number): boolean;
   dispose(): void;
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
   ctx.beginPath();
   if (r <= 0) {
      ctx.rect(x, y, w, h);
      return;
   }
   ctx.moveTo(x + r, y);
   ctx.arcTo(x + w, y, x + w, y + h, r);
   ctx.arcTo(x + w, y + h, x, y + h, r);
   ctx.arcTo(x, y + h, x, y, r);
   ctx.arcTo(x, y, x + w, y, r);
   ctx.closePath();
}

function createRenderer(canvas: HTMLCanvasElement, items: LiquidDragItem[], refresh: () => void): Renderer | null {
   const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
   if (!gl) return null;
   const program = makeProgram(gl);
   if (!program) return null;
   const uniforms: Record<string, WebGLUniformLocation | null> = {};
   for (const key of [
      'aspect',
      'progress',
      'velocity',
      'pointerY',
      'bgA',
      'bgB',
      'layoutA',
      'layoutB',
      'sizes',
      'rotateImages',
      'effects',
      'positions',
   ]) {
      uniforms[key] = gl.getUniformLocation(program, key);
   }
   ['titleA', 'imageA', 'titleB', 'imageB'].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(program, name), i));
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
   const buffer = document.createElement('canvas');
   const ctx = buffer.getContext('2d') as CanvasRenderingContext2D;
   const swatch = document
      .createElement('canvas')
      .getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
   swatch.canvas.width = swatch.canvas.height = 1;
   const cache = new Map<number, Entry>();
   let lastFont = '';

   function upload(texture: WebGLTexture | null) {
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, buffer);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR_MIPMAP_LINEAR);
      gl!.generateMipmap(gl!.TEXTURE_2D);
   }

   function paintTitle(index: number, entry: Entry) {
      const { title, color, background } = items[index];
      const mark = title.endsWith('™');
      const text = mark ? title.slice(0, -1) : title;
      buffer.width = Math.round(clamp(canvas.width * 1.5, 960, 1536));
      buffer.height = Math.round(buffer.width / 3);
      swatch.fillStyle = background || '#d4d7e5';
      swatch.fillRect(0, 0, 1, 1);
      entry.bg = Array.from(swatch.getImageData(0, 0, 1, 1).data.slice(0, 3), (v) => v / 255);
      ctx.font = lastFont;
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '-8px';
      const width = ctx.measureText(text).width;
      const fullWidth = Math.max(730, width + (mark ? 132 : 48));
      const h = ctx.measureText('H').actualBoundingBoxAscent;
      const scale = buffer.width / fullWidth;
      ctx.translate(buffer.width / 2, buffer.height / 2);
      ctx.scale(scale, scale);
      ctx.fillStyle = color || '#171923';
      ctx.fillText(text, -(width + 8) / 2, h / 2);
      if (mark) {
         ctx.font = 'bold 46px Arial, sans-serif';
         (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
         ctx.fillText('™', width / 2 + 4, -h / 2 + 32);
      }
      entry.metrics = [fullWidth / 200, buffer.width / buffer.height, items[index].imageScale ?? 1];
      upload(entry.title);
   }

   function load(index: number): Entry {
      const cached = cache.get(index);
      if (cached) return cached;
      const image = new Image();
      const entry: Entry = {
         title: gl!.createTexture(),
         product: gl!.createTexture(),
         image,
         bg: [],
         metrics: [],
         ready: false,
      };
      cache.set(index, entry);
      paintTitle(index, entry);
      image.crossOrigin = 'anonymous';
      image.decoding = 'async';
      image.onload = () => {
         const side = Math.round(clamp(canvas.width * 1.25, 768, 1280));
         buffer.width = buffer.height = side;
         const scale = (0.8 * side) / Math.max(image.naturalWidth, image.naturalHeight * 1.5);
         const w = image.naturalWidth * scale,
            h = image.naturalHeight * scale;
         const x = (side - w) / 2,
            y = (side - h) / 2;
         const r = Math.min(w, h) * (items[index].radius ?? 0);
         // Sombra: se pinta con la silueta redondeada (el clip la cortaría).
         ctx.save();
         ctx.fillStyle = '#000';
         ctx.shadowColor = 'rgba(0,0,0,0.28)';
         ctx.shadowBlur = side * 0.045;
         ctx.shadowOffsetY = side * 0.024;
         roundedRect(ctx, x, y, w, h, r);
         ctx.fill();
         ctx.shadowBlur = side * 0.012;
         ctx.shadowOffsetY = side * 0.013;
         ctx.shadowColor = 'rgba(0,0,0,0.18)';
         ctx.fill();
         ctx.restore();
         ctx.save();
         roundedRect(ctx, x, y, w, h, r);
         ctx.clip();
         ctx.drawImage(image, x, y, w, h);
         ctx.restore();
         upload(entry.product);
         entry.ready = true;
         refresh();
      };
      image.src = items[index].image;
      return entry;
   }

   function remove(entry: Entry, index: number) {
      entry.image.onload = null;
      gl!.deleteTexture(entry.title);
      gl!.deleteTexture(entry.product);
      cache.delete(index);
   }

   function bind(entry: Entry, start: number) {
      gl!.activeTexture(gl!.TEXTURE0 + start);
      gl!.bindTexture(gl!.TEXTURE_2D, entry.title);
      gl!.activeTexture(gl!.TEXTURE0 + start + 1);
      gl!.bindTexture(gl!.TEXTURE_2D, entry.product);
   }

   return {
      resetFont() {
         lastFont = '';
      },
      draw(position, speed, y, options, at) {
         const { distortion, dispersion, shine, titleSize, imageSize, fontFamily, fontWeight } = options;
         const font = `${fontWeight} 200px ${fontFamily}`;
         if (lastFont !== font) {
            lastFont = font;
            cache.forEach((entry, index) => paintTitle(index, entry));
         }
         const base = Math.floor(position);
         const progress = position - base;
         const current = at(base),
            next = at(base + 1),
            prev = at(base - 1);
         const a = load(current);
         const b = progress ? load(next) : a;
         if (!progress) {
            if (a.ready) {
               load(next);
               load(prev);
            }
            cache.forEach((entry, index) => {
               if (index !== current && index !== next && index !== prev) remove(entry, index);
            });
         }
         if (!a.ready || !b.ready) return false;
         bind(a, 0);
         bind(b, 2);
         gl.uniform3fv(uniforms.bgA, a.bg);
         gl.uniform3fv(uniforms.bgB, b.bg);
         gl.uniform3fv(uniforms.layoutA, a.metrics);
         gl.uniform3fv(uniforms.layoutB, b.metrics);
         gl.uniform2f(uniforms.sizes, titleSize, imageSize);
         gl.uniform1i(uniforms.rotateImages, options.rotateImages ? 1 : 0);
         gl.uniform3f(uniforms.effects, distortion, dispersion, shine);
         gl.uniform2f(uniforms.positions, options.titleY, options.imageY);
         gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
         gl.uniform1f(uniforms.progress, progress);
         gl.uniform1f(uniforms.velocity, speed);
         gl.uniform1f(uniforms.pointerY, y);
         gl.viewport(0, 0, canvas.width, canvas.height);
         gl.drawArrays(gl.TRIANGLES, 0, 3);
         return true;
      },
      dispose() {
         cache.forEach(remove);
         gl.deleteProgram(program);
      },
   };
}

export interface LiquidDragController {
   /** Empieza a cargar imágenes y a pintar (llamar cuando esté cerca del viewport). */
   start(): void;
   go(step: number): void;
   destroy(): void;
}

/**
 * Monta el carrusel sobre `host` (contenedor con tamaño) y `canvas`.
 * Devuelve null si no hay WebGL2: el llamador conserva su versión estática.
 */
export function mountLiquidDrag(
   host: HTMLElement,
   canvas: HTMLCanvasElement,
   slides: LiquidDragItem[],
   partial: Partial<LiquidDragOptions>,
   onIndexChange?: (index: number) => void,
): LiquidDragController | null {
   const count = slides.length;
   if (!count) return null;
   const opts: LiquidDragOptions = { ...LIQUID_DRAG_DEFAULTS, ...partial };
   const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
   const at = (n: number) => (opts.loop ? ((n % count) + count) % count : clamp(n, 0, count - 1));
   let frame = 0;
   let last = 0;
   let started = false;
   let selected = 0;
   let position = 0;
   let target = 0;
   let velocity = 0;
   let pointerY = 0.5;
   let drag: { id: number; x: number; origin: number; time: number; speed: number; bounds: DOMRect } | null = null;
   let tween: { from: number; to: number; start: number; length: number; momentum: number | null } | null = null;

   function refresh() {
      if (started && !frame) frame = requestAnimationFrame(tick);
   }

   let renderer = createRenderer(canvas, slides, refresh);
   if (!renderer) return null;

   function tick(now: number) {
      frame = 0;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const before = position;
      if (drag && renderer && !motion.matches) {
         const offset = position - target;
         const decay = Math.exp(-20 * dt);
         const travel = (velocity + 20 * offset) * dt;
         position = target + (offset + travel) * decay;
         velocity = (velocity - 20 * travel) * decay;
         if (Math.abs(target - position) < 0.0001 && Math.abs(velocity) < 0.001) {
            position = target;
            velocity = 0;
         }
      } else if (tween) {
         const t =
            !renderer || motion.matches || tween.length <= 0 ? 1 : clamp((now - tween.start) / tween.length, 0, 1);
         let ease = t * t * (3 - 2 * t);
         if (tween.momentum !== null) {
            const slope = 1 - tween.momentum;
            ease = (1 - (1 + 7 * t * slope) * Math.exp(-7 * t)) / (1 - (1 + 7 * slope) * Math.exp(-7));
         }
         position = tween.from + (tween.to - tween.from) * ease;
         velocity += ((position - before) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
         if (t === 1) {
            selected = position = target = at(tween.to);
            tween = null;
            velocity = 0;
         }
      }
      const width = host.clientWidth,
         height = host.clientHeight;
      if (width && height && renderer) {
         const dpr = Math.min(
            window.devicePixelRatio || 1,
            Math.max(0.5, opts.maxDpr),
            Math.sqrt(2400000 / (width * height)),
         );
         const w = Math.round(width * dpr),
            h = Math.round(height * dpr);
         if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
         }
         const drawOpts = w / h < 1.25 && opts.narrow ? { ...opts, ...opts.narrow } : opts;
         const ready = renderer.draw(position, velocity, pointerY, drawOpts, at);
         if (!tween && !drag) host.toggleAttribute('data-loading', !ready);
      }
      if (tween || (drag && renderer && !motion.matches && (position !== target || Math.abs(velocity) > 0.001)))
         refresh();
   }

   function animate(to: number, release: boolean) {
      const lead = target - position;
      target = opts.loop ? to : at(to);
      const next = at(target);
      const distance = Math.min(1, Math.abs(target - position));
      const length = Math.max(0, opts.duration) * (release ? 800 : 1000 * Math.sqrt(distance));
      tween = {
         from: position,
         to: target,
         start: performance.now(),
         length: position === target ? 0 : length,
         momentum: release && distance > 0 ? clamp((1.38 * lead) / (target - position), 0, 1) : null,
      };
      if (next !== selected) {
         selected = next;
         onIndexChange?.(next);
      }
      refresh();
   }

   function go(step: number) {
      if (count < 2 || drag) return;
      pointerY = 0.5;
      const next = (tween?.to ?? selected) + step;
      if (Math.abs(next - position) > 2 || (!opts.loop && at(next) !== next)) return;
      animate(next, false);
   }

   function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0 || !opts.draggable || count < 2 || (e.target as Element).closest('button'))
         return;
      const bounds = host.getBoundingClientRect();
      host.setPointerCapture(e.pointerId);
      host.style.cursor = 'grabbing';
      host.setAttribute('data-pointer', ''); // sin anillo de foco por clic/tacto
      host.focus({ preventScroll: true });
      drag = { id: e.pointerId, x: e.clientX, origin: position, time: e.timeStamp, speed: 0, bounds };
      tween = null;
      velocity = 0;
      target = position;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
   }

   function move(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const { bounds, origin, x } = drag;
      const delta = ((x - e.clientX) * opts.dragSensitivity) / bounds.width;
      const value = clamp(origin + delta, Math.ceil(origin) - 1, Math.floor(origin) + 1);
      const next = opts.loop ? value : at(value);
      const speed = ((next - target) * 1000) / Math.max(8, e.timeStamp - drag.time);
      drag.speed = 0.4 * drag.speed + 0.6 * speed;
      drag.time = e.timeStamp;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
      target = next;
      refresh();
   }

   function up(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const { origin, speed, time } = drag;
      const delta = target - origin;
      const flick = e.timeStamp - time < 100 && Math.abs(speed) > 0.55 && Math.abs(delta) > 0.025;
      const advance = e.type === 'pointerup' && (Math.abs(delta) > 0.15 || flick);
      const to = advance ? (delta > 0 ? Math.floor(origin) + 1 : Math.ceil(origin) - 1) : Math.round(origin);
      drag = null;
      host.style.cursor = opts.draggable ? 'grab' : '';
      animate(to, true);
   }

   function key(e: KeyboardEvent) {
      host.removeAttribute('data-pointer');
      if (count < 2 || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
         e.preventDefault();
         go(e.key === 'ArrowRight' ? 1 : -1);
      }
   }

   function lost(event: Event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
   }

   function restored() {
      renderer = createRenderer(canvas, slides, refresh);
      refresh();
   }

   function fontsReady() {
      renderer?.resetFont();
      refresh();
   }

   const canDrag = opts.draggable && count > 1;
   host.style.touchAction = canDrag ? 'pan-y pinch-zoom' : 'auto';
   if (canDrag) host.style.cursor = 'grab';

   const observer = new ResizeObserver(refresh);
   observer.observe(host);
   document.fonts?.addEventListener('loadingdone', fontsReady);
   host.addEventListener('pointerdown', down);
   host.addEventListener('pointermove', move);
   host.addEventListener('pointerup', up);
   host.addEventListener('pointercancel', up);
   host.addEventListener('lostpointercapture', up);
   host.addEventListener('keydown', key);
   canvas.addEventListener('webglcontextlost', lost);
   canvas.addEventListener('webglcontextrestored', restored);

   return {
      start() {
         if (started) return;
         started = true;
         refresh();
      },
      go,
      destroy() {
         observer.disconnect();
         document.fonts?.removeEventListener('loadingdone', fontsReady);
         host.removeEventListener('pointerdown', down);
         host.removeEventListener('pointermove', move);
         host.removeEventListener('pointerup', up);
         host.removeEventListener('pointercancel', up);
         host.removeEventListener('lostpointercapture', up);
         host.removeEventListener('keydown', key);
         canvas.removeEventListener('webglcontextlost', lost);
         canvas.removeEventListener('webglcontextrestored', restored);
         cancelAnimationFrame(frame);
         renderer?.dispose();
      },
   };
}
