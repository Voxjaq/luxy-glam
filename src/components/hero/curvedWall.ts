/**
 * Draws three rows of photos as if they hung on the inside of a curved wall,
 * drifting slowly in opposite directions. Plain WebGL, no library.
 *
 * Each photo is a strip of thin columns. A column's height grows with the
 * square of its distance from the centre, which bends the rows.
 */
const COLUMNS = 24;

const VERTEX = `#version 300 es
in vec2 corner;            // 0..1 across and down one photo
uniform vec2 view, origin, size, bend;
out vec2 at;
void main() {
  at = corner;
  vec2 p = origin + corner * size;              // pixels from the centre
  float u = p.x / (view.x * 0.5);
  p *= vec2(1.0 + bend.x * u * u, 1.0 + bend.y * u * u);
  gl_Position = vec4(p.x / view.x * 2.0, -p.y / view.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D photo;
uniform vec2 size, crop;
uniform float radius, shown;
uniform vec3 blank;
out vec4 color;
void main() {
  vec2 q = abs((at - 0.5) * size) - size * 0.5 + radius;
  float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, edge / max(fwidth(edge), 0.001));
  vec3 rgb = mix(blank, texture(photo, (at - 0.5) * crop + 0.5).rgb, shown);
  color = vec4(rgb, 1.0) * inside;
}`;

interface Photo {
  texture: WebGLTexture;
  aspect: number;
  /** 0 while loading, then fades to 1. */
  shown: number;
  ready: boolean;
}

export interface Wall {
  setPlaying: (playing: boolean) => void;
  destroy: () => void;
}

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Returns null when the browser cannot do it, so the caller can show plain images. */
export function createWall(
  canvas: HTMLCanvasElement,
  urls: string[],
  playing: boolean,
  onLost: () => void
): Wall | null {
  const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true });
  const program = gl && compile(gl);
  if (!gl || !program) return null;

  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniform = {
    view: at('view'), origin: at('origin'), size: at('size'), bend: at('bend'),
    crop: at('crop'), radius: at('radius'), shown: at('shown'), blank: at('blank'),
  };

  const strip: number[] = [];
  for (let i = 0; i <= COLUMNS; i++) strip.push(i / COLUMNS, 0, i / COLUMNS, 1);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strip), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform3f(uniform.blank, 0.914, 0.847, 0.792); // brand nude, while a photo loads

  let destroyed = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let drift = 0;

  const photos: Photo[] = urls.map((url) => {
    const photo: Photo = { texture: gl.createTexture(), aspect: 0.75, shown: 0, ready: false };
    gl.bindTexture(gl.TEXTURE_2D, photo.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (destroyed) return;
      gl.bindTexture(gl.TEXTURE_2D, photo.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      photo.aspect = img.naturalWidth / img.naturalHeight;
      photo.ready = true;
      schedule();
    };
    img.src = url;
    return photo;
  });

  function draw(now: number) {
    frame = 0;
    if (!gl || destroyed) return;
    const step = last ? Math.min(now - last, 50) / 1000 : 0;
    last = now;
    if (playing) drift += step;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const pw = Math.round(w * ratio);
    const ph = Math.round(h * ratio);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    gl.viewport(0, 0, pw, ph);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const wide = w >= 768;
    const tileH = h * (wide ? 0.56 : 0.4);
    const tileW = tileH * 0.74;
    const gap = wide ? 18 : 10;
    const pitch = tileW + gap;
    gl.uniform2f(uniform.view, w, h);
    gl.uniform2f(uniform.size, tileW, tileH);
    gl.uniform2f(uniform.bend, wide ? 0.14 : 0.05, wide ? 0.5 : 0.18);
    gl.uniform1f(uniform.radius, wide ? 14 : 10);

    let fading = false;
    for (const p of photos) {
      if (p.ready && p.shown < 1) {
        p.shown = Math.min(1, p.shown + step * 2.5 + 0.02);
        fading = true;
      }
    }

    for (let row = -1; row <= 1; row++) {
      const direction = row === 0 ? -1 : 1;
      const shift = drift * (row === 0 ? 22 : 15) * direction + (row === 0 ? pitch / 2 : 0);
      const first = Math.floor((-w / 2 - shift) / pitch);
      const lastTile = Math.ceil((w / 2 - shift) / pitch);
      for (let i = first; i < lastTile; i++) {
        const n = photos.length;
        const index = (((i + (row + 1) * 3 + (row === 1 ? 1 : 0)) % n) + n) % n;
        const photo = photos[index];
        if (!photo) continue;
        // Fill the frame without stretching, like CSS object-fit: cover.
        const frameAspect = tileW / tileH;
        const cropX = photo.aspect > frameAspect ? frameAspect / photo.aspect : 1;
        const cropY = photo.aspect > frameAspect ? 1 : photo.aspect / frameAspect;
        gl.bindTexture(gl.TEXTURE_2D, photo.texture);
        gl.uniform2f(uniform.origin, i * pitch + shift, row * (tileH + gap) - tileH / 2);
        gl.uniform2f(uniform.crop, cropX, cropY);
        gl.uniform1f(uniform.shown, photo.shown);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, strip.length / 2);
      }
    }
    if (playing || fading) schedule();
    else last = 0;
  }

  function schedule() {
    if (!frame && visible && !destroyed) frame = requestAnimationFrame(draw);
  }

  // Stop drawing when the hero is scrolled away, to save battery.
  const watcher = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    last = 0;
    if (visible) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  watcher.observe(canvas);
  const resizer = new ResizeObserver(schedule);
  resizer.observe(canvas);
  canvas.addEventListener('webglcontextlost', onLost);
  schedule();

  return {
    setPlaying(next) {
      playing = next;
      last = 0;
      schedule();
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      watcher.disconnect();
      resizer.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      for (const p of photos) gl.deleteTexture(p.texture);
      gl.deleteProgram(program);
    },
  };
}
