// Small dependency-free WebGL model of a flight case, used by the designer and the home page.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const METAL = rgb('#c4c9ce'), CORNER = rgb('#dfe3e6'), FOAM = rgb('#4a4c50'), DARK = rgb('#2a2b2d'), RUBBER = rgb('#202124'), HOT = rgb('#ffb21f');
const VS = `attribute vec3 p;attribute vec3 n;attribute vec4 c;uniform mat4 m;uniform mat3 r;varying vec3 vn;varying vec4 vc;void main(){gl_Position=m*vec4(p,1.);vn=r*n;vc=c;}`;
const FS = `precision mediump float;varying vec3 vn;varying vec4 vc;void main(){vec3 n=normalize(vn);float d=max(dot(n,normalize(vec3(-.45,.8,.65))),0.);float f=max(dot(n,normalize(vec3(.8,.15,.5))),0.);float s=pow(max(dot(n,normalize(vec3(-.25,.5,.9))),0.),24.)*vc.a;gl_FragColor=vec4(vc.rgb*(.42+.62*d+.22*f)+s*.45,1.);}`;

function geometry(o) {
  const out = [];
  const big = Math.max(o.length, o.width, o.height);
  const X = 2 * o.length / big, Z = 2 * o.width / big, H = 2 * o.height / big;
  const lidH = Math.min(H * .36, .55), B = H - lidH, t = .035, f = Math.min(.09, X * .1, Z * .1, H * .12), e = .055;
  const lift = o.wheels ? .2 : .03, panel = rgb(o.color);
  const angle = o.open * 1.83, ca = Math.cos(angle), sa = Math.sin(angle);
  const hinge = [B + lift, -Z / 2];
  const lid = (v) => { const y = v[1] - hinge[0], z = v[2] - hinge[1]; return [v[0], hinge[0] + y * ca + z * sa, hinge[1] - y * sa + z * ca]; };
  const lidN = (v) => [v[0], v[1] * ca + v[2] * sa, -v[1] * sa + v[2] * ca];
  const tri = (a, b, c, n, col, shine, L) => { for (const v of [a, b, c]) out.push(...(L ? lid(v) : v), ...(L ? lidN(n) : n), ...col, shine); };
  const tint = (col, part) => o.highlight === part ? col.map((v, i) => v * .2 + HOT[i] * .8) : col;
  const box = (x, y, z, sx, sy, sz, col, part, shine, L) => {
    y += lift; col = tint(col, part);
    const a = [x - sx / 2, y, z - sz / 2], b = [x + sx / 2, y + sy, z + sz / 2];
    const P = (i, j, k) => [i ? b[0] : a[0], j ? b[1] : a[1], k ? b[2] : a[2]];
    for (const [n, q] of [[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]], [[-1,0,0],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]], [[0,1,0],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]], [[0,-1,0],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]], [[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]], [[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]]]) {
      const v = q.map((k) => P(...k)); tri(v[0], v[1], v[2], n, col, shine, L); tri(v[0], v[2], v[3], n, col, shine, L);
    }
  };
  const shell = (y, h, floorAt, L) => {
    box(0, floorAt, 0, X, t, Z, panel, 'panel', .25, L);
    for (const s of [-1, 1]) {
      box(s * (X - t) / 2, y + .01, 0, t, h - .02, Z, panel, 'panel', .25, L);
      box(0, y + .01, s * (Z - t) / 2, X - .004, h - .02, t, panel, 'panel', .25, L);
      for (const yy of [y, y + h - e]) { const lo = yy === y && !L ? .012 : 0, hi = yy !== y && L ? .012 : 0; box(s * (X - e) / 2, yy - lo, 0, e + .024, e + lo + hi, Z + .024, METAL, 'edge', 1, L); box(0, yy - lo, s * (Z - e) / 2, X + .024, e + lo + hi, e + .024, METAL, 'edge', 1, L); }
      for (const q of [-1, 1]) box(s * (X - e) / 2, y + .006, q * (Z - e) / 2, e + .018, h - .012, e + .018, METAL, 'edge', 1, L);
    }
  };
  shell(0, B, 0, false); shell(B, lidH, H - t, true);
  // Each corner is three thin plates, so nothing pokes into the padded interior.
  const c = .16, k = .03;
  for (const s of [-1, 1]) for (const q of [-1, 1]) for (const L of [false, true]) {
    const y = L ? H - c + .022 : -.022, ex = s * (X / 2 + .022), ez = q * (Z / 2 + .022);
    box(ex - s * k / 2, y, ez - q * c / 2, k, c, c, CORNER, 'corner', 1, L);
    box(ex - s * c / 2, y, ez - q * k / 2, c, c, k, CORNER, 'corner', 1, L);
    box(ex - s * c / 2, L ? H + .022 - k : -.022, ez - q * c / 2, c, k, c, CORNER, 'corner', 1, L);
  }
  const ix = X - 2 * t, iz = Z - 2 * t;
  box(0, t, 0, ix, f, iz, FOAM, 'foam', 0, false);
  for (const s of [-1, 1]) { box(s * (ix - f) / 2, t, 0, f, B - t - e, iz, FOAM, 'foam', 0, false); box(0, t, s * (iz - f) / 2, ix, B - t - e, f, FOAM, 'foam', 0, false); }
  if (o.interior === 'dividers') { const k = Math.max(1, Math.min(4, Math.round(X / .75))); for (let i = 1; i <= k; i++) box(-ix / 2 + ix * i / (k + 1), t, 0, .05, (B - t) * .82, iz - 2 * f, FOAM.map((v) => v * 1.45), 'foam', 0, false); }
  if (o.interior === 'fitted') { const top = (B - t) * .55, w = (ix - 2 * f), d = (iz - 2 * f); for (const s of [-1, 1]) { box(s * w * .37, t, 0, w * .26, top, d, FOAM.map((v) => v * 1.3), 'foam', 0, false); box(0, t, s * d * .37, w * .48, top, d * .26, FOAM.map((v) => v * 1.3), 'foam', 0, false); } }
  if (o.open > .02) {
    const nx = Math.max(3, Math.round(ix / .15)), nz = Math.max(3, Math.round(iz / .15)), dx = (ix - .05) / nx, dz = (iz - .05) / nz, y0 = H - t + lift, y1 = y0 - Math.min(.1, lidH * .5), col = tint(FOAM.map((v) => v * 1.12), 'foam');
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = -ix / 2 + .025 + i * dx, z = -iz / 2 + .025 + j * dz, m = [x + dx / 2, y1, z + dz / 2], q = [[x, y0, z], [x + dx, y0, z], [x + dx, y0, z + dz], [x, y0, z + dz]];
      [[0, -.7, -.7], [.7, -.7, 0], [0, -.7, .7], [-.7, -.7, 0]].forEach((n, k) => tri(q[k], q[(k + 1) % 4], m, n, col, 0, true));
    }
  }
  for (const s of [-1, 1]) { const x = s * X * .28; box(x, B - .17, Z / 2 + .02, .15, .16, .05, CORNER, 'latch', 1, false); box(x, B + .01, Z / 2 + .02, .15, .1, .05, CORNER, 'latch', 1, true); box(x, B - .1, Z / 2 + .055, .06, .1, .04, METAL, 'latch', 1, false); }
  for (const s of [-1, 1]) { box(s * X * .28, B - .13, -Z / 2 - .02, .2, .13, .04, CORNER, 'latch', 1, false); box(s * X * .28, B + .01, -Z / 2 - .02, .2, .1, .04, CORNER, 'latch', 1, true); }
  const hy = B * .42;
  for (const s of [-1, 1]) box(s * .17, hy, Z / 2 + .05, .06, .08, .1, METAL, 'handle', 1, false);
  box(0, hy + .01, Z / 2 + .11, .4, .065, .055, DARK, 'handle', .3, false);
  for (const s of [-1, 1]) { for (const q of [-1, 1]) box(s * (X / 2 + .04), hy, q * .15, .08, .08, .05, METAL, 'handle', 1, false); box(s * (X / 2 + .1), hy + .01, 0, .055, .065, .36, DARK, 'handle', .3, false); }
  if (o.wheels) for (const s of [-1, 1]) for (const q of [-1, 1]) {
    const x = s * (X / 2 - .2), z = q * (Z / 2 - .17), r = .085, w = .035, n = 18, rub = tint(RUBBER, 'wheel');
    box(x, -.045, z, .2, .035, .2, METAL, 'wheel', 1, false);
    for (const k of [-1, 1]) box(x + k * .055, -.12, z, .02, .08, .08, METAL, 'wheel', 1, false);
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, A = [Math.cos(a), Math.sin(a)], C = [Math.cos(b), Math.sin(b)], y = lift - .115;
      const p = (d, u) => [x + d * w, y + u[1] * r, z + u[0] * r];
      tri(p(-1, A), p(1, A), p(1, C), [0, A[1], A[0]], rub, .3, false); tri(p(-1, A), p(1, C), p(-1, C), [0, C[1], C[0]], rub, .3, false);
      for (const d of [-1, 1]) tri([x + d * w, y, z], p(d, A), p(d, C), [d, 0, 0], rub.map((v) => v * 1.7), .3, false);
    }
  }
  return { data: new Float32Array(out), mid: (H + lift) / 2, reach: .5 * Math.hypot(X, Z, H + lift + Z * .72) , rise: Z * .3 };
}

export function createCase(canvas, initial = {}) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) return null;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.enable(gl.DEPTH_TEST);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  [['p', 3, 0], ['n', 3, 12], ['c', 4, 24]].forEach(([name, size, off]) => { const at = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 40, off); });
  const uM = gl.getUniformLocation(pr, 'm'), uR = gl.getUniformLocation(pr, 'r');
  const target = { length: 70, width: 45, height: 40, open: 1, yaw: -.6, pitch: .42, wheels: true, interior: 'dividers', color: '#26282b', highlight: '', ...initial };
  const now = { ...target };
  let frame = 0, last = 0, velocity = 0, spin = 0, held = false, visible = true, shape = '', g;
  function draw(time) {
    frame = 0;
    const dt = Math.min(.05, last ? (time - last) / 1000 : 0);
    let moving = false;
    // The slow turn and the glide after a swipe move both values, so they stay smooth.
    const push = held ? 0 : (spin + velocity) * dt;
    if (push) { target.yaw += push; now.yaw += push; }
    velocity *= Math.exp(-3.2 * dt); if (Math.abs(velocity) < .03) velocity = 0;
    if (!held && (spin || velocity)) moving = true;
    for (const k of ['length', 'width', 'height', 'open', 'yaw', 'pitch']) {
      const d = target[k] - now[k];
      if (Math.abs(d) > .002) { now[k] += d * .16; moving = true; } else now[k] = target[k];
    }
    for (const k of ['wheels', 'interior', 'color', 'highlight']) now[k] = target[k];
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const key = [now.length, now.width, now.height, now.open, now.wheels, now.interior, now.color, now.highlight].join();
    if (key !== shape) { shape = key; g = geometry(now); gl.bufferData(gl.ARRAY_BUFFER, g.data, gl.DYNAMIC_DRAW); }
    const asp = w / h, F = 3.4, D = g.reach * F * 1.02 * Math.max(1, 1 / asp) * (1 + .16 * now.open) + g.reach * .3;
    const cy = Math.cos(now.yaw), sy = Math.sin(now.yaw), cp = Math.cos(now.pitch), sp = Math.sin(now.pitch);
    const r = [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy];
    const ty = -(g.mid + g.rise * now.open), n = .6, z = 40, a = (z + n) / (n - z), b = 2 * z * n / (n - z);
    const T = [0, r[4] * ty, r[5] * ty - D];
    gl.uniformMatrix4fv(uM, false, [F / asp * r[0], F * r[1], a * r[2], -r[2], F / asp * r[3], F * r[4], a * r[5], -r[5], F / asp * r[6], F * r[7], a * r[8], -r[8], 0, F * T[1], a * T[2] + b, -T[2]]);
    gl.uniformMatrix3fv(uR, false, r);
    gl.drawArrays(gl.TRIANGLES, 0, g.data.length / 10);
    last = moving ? time : 0;
    if (moving) queue();
  }
  const queue = () => { if (!frame && visible) frame = requestAnimationFrame(draw); };
  new ResizeObserver(queue).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) queue(); }).observe(canvas);
  canvas.addEventListener('webglcontextlost', () => canvas.closest('[data-stage]')?.classList.add('no-3d'));
  queue();
  // Drag or swipe sideways to turn the case all the way round. One swipe across the picture is a full turn.
  function drag(onStart) {
    let from = null, at = 0;
    canvas.addEventListener('pointerdown', (e) => {
      if (from || e.button) return;
      from = [e.clientX, e.clientY, e.pointerId]; at = e.timeStamp; held = true; velocity = 0; spin = 0; now.yaw = target.yaw;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      onStart?.();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from[2]) return;
      const step = (e.clientX - from[0]) * 6.2832 / Math.max(260, Math.min(620, canvas.clientWidth));
      target.yaw += step; now.yaw += step;
      if (e.pointerType === 'mouse') target.pitch = Math.max(-.1, Math.min(1.25, target.pitch + (e.clientY - from[1]) * .006));
      velocity = velocity * .4 + .6 * step / Math.max(.008, (e.timeStamp - at) / 1000);
      from[0] = e.clientX; from[1] = e.clientY; at = e.timeStamp; queue();
    });
    const end = (e) => {
      if (!from || e.pointerId !== from[2]) return;
      from = null; held = false;
      velocity = calm || e.type === 'pointercancel' || e.timeStamp - at > 90 ? 0 : Math.max(-7, Math.min(7, velocity));
      queue();
    };
    for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, end);
  }
  return { state: target, drag, spin(speed) { spin = speed; velocity = 0; queue(); }, set(values, instant) { Object.assign(target, values); if (instant) Object.assign(now, values); queue(); } };
}
