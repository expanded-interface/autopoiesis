// Lo que se produce a sí mismo · WebXR (XR Blocks) para Meta Quest 2
// Tres piezas, una interacción por pieza, un trazo por interacción, un símbolo final.
import * as THREE from 'three';
import * as xb from 'xrblocks';

// ---------------------------------------------------------------- constantes
const INK = '#2c2740', INK2 = '#5f5876', HOT = '#e0567f';
const RING_R = 2.1;            // radio del anillo de esferas (m)
const NODE_H = 1.25;           // altura de las esferas
const SPH_R = 0.32;            // radio de cada esfera
const POINTS_XR = 42000;       // puntos por pieza en el visor
const POINTS_DESK = 60000;
const PINK = new THREE.Color(HOT);

const NODES = [
  {key: 'hakea', id: 'N·01', name: 'Hakea', role: 'organismo', concept: 'clausura operacional',
    ang: 0, scale: 0.52, tilt: 0, spin: 0.4, stageDist: 1.15, trace: 'gesto',
    hint: 'Pasa la mano o el control a través de las hojas',
    lines: [
      'Una red que produce lo que la produce. Tócala.',
      'La desarmaste. Mira lo que hace ahora.',
      'Se rehízo desde adentro. Nadie la reparó: se reparó.',
      'Su estructura cambia a cada instante. Su organización, no.',
      'Mientras siga haciéndose, está viva. Tu gesto queda como trazo.']},
  {key: 'corazones', id: 'N·02', name: 'Corazones', role: 'medio', concept: 'acoplamiento estructural',
    ang: 2.0944, scale: 0.7, tilt: 1.05, spin: 0, stageDist: 1.45, trace: 'pulso',
    hint: 'Acércate despacio · aléjate · muévete rápido',
    lines: [
      'La piedra no se produce a sí misma, pero cambia contigo.',
      'Te acercaste y se abrió. Ahí están los dos corazones.',
      'Se recoge cuando te alejas o te apuras. Sigue siendo ella.',
      'Acoplamiento estructural: cambiar juntos sin dejar de ser lo que se es.',
      'Tu distancia en el tiempo queda como trazo.']},
  {key: 'sendero', id: 'N·03', name: 'Sendero', role: 'caminante', concept: 'enacción',
    ang: 4.1888, scale: 0.62, tilt: 0.35, spin: -0.5, stageDist: 1.25, trace: 'recorrido',
    hint: 'Camina, o marca el paso en tu lugar',
    lines: [
      'Este camino no existe todavía.',
      'Existe solo lo que ya anduviste.',
      'Los peldaños ordenan los pasos; los pasos sostienen los peldaños.',
      'Mira tus pies: el suelo también cambia contigo.',
      'Se hace camino al andar. Tus pasos quedan como trazo.']},
];
const FINAL_LINES = ['Organismo, medio, caminante.', 'Ninguno se explica sin los otros.', 'La red no tiene centro. Tú estabas en él.'];
const STEPS_GOAL = 16;

// ---------------------------------------------------------------- utilidades
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
function noRaycast(o) { o.traverse((c) => { c.raycast = () => {}; }); return o; }
function headPos(t = new THREE.Vector3()) { return xb.core.camera.getWorldPosition(t); }
function headYaw() { const d = xb.core.camera.getWorldDirection(tmpV2); return Math.atan2(-d.x, -d.z); }

// ---------------------------------------------------------------- audio (sintetizado, sin archivos)
class Sound {
  constructor() { this.ctx = null; }
  wake() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination); } catch (e) { return; }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }
  tone(freq, dur = 0.6, type = 'sine', gain = 0.12, when = 0) {
    if (!this.ctx) return; const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  noise(dur = 0.25, gain = 0.08, freq = 2400) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    const b = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate); const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
    const s = this.ctx.createBufferSource(); s.buffer = b; const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    const g = this.ctx.createGain(); g.gain.value = gain; s.connect(f).connect(g).connect(this.master); s.start(t);
  }
  scatter(k) { this.noise(0.18 + k * 0.2, 0.05 + k * 0.08, 1800 + k * 2500); }
  repair() { [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 1.2, 'sine', 0.07, i * 0.09)); }
  step(i) { this.tone(196 * 2 ** (((i * 5) % 12) / 12), 0.35, 'triangle', 0.1); this.noise(0.06, 0.05, 900); }
  open(v) { this.tone(220 + v * 220, 0.5, 'sine', 0.04); }
  trace() { [392, 587.33, 880].forEach((f, i) => this.tone(f, 1.6, 'sine', 0.06, i * 0.18)); }
  final() { [261.63, 329.63, 392, 523.25, 659.25].forEach((f, i) => this.tone(f, 3.5, 'sine', 0.06, i * 0.25)); }
}
const sound = new Sound();

function haptic(intensity = 0.4, ms = 30) {
  for (const c of xb.core.input?.controllers || []) {
    const act = c?.inputSource?.gamepad?.hapticActuators?.[0];
    if (act?.pulse) try { act.pulse(intensity, ms); } catch (e) {}
  }
}

// ---------------------------------------------------------------- texturas
function nodeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(58,34,54,1)'); gr.addColorStop(0.12, 'rgba(58,34,54,1)'); gr.addColorStop(0.2, 'rgba(224,86,127,.85)');
  gr.addColorStop(0.45, 'rgba(238,170,190,.45)'); gr.addColorStop(0.75, 'rgba(159,180,220,.25)'); gr.addColorStop(1, 'rgba(159,180,220,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let NODE_TEX = null;
function nodeSprite(size = 0.06) {
  NODE_TEX ||= nodeTexture();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: NODE_TEX, transparent: true, depthWrite: false}));
  s.scale.setScalar(size); return noRaycast(s);
}

// ---------------------------------------------------------------- shaders
const POINT_VS = /* glsl */ `
attribute vec3 aShape, aSphere, aDisp; attribute float aRand, aParam;
uniform float uTime, uMorph, uS, uR, uAct, uDone, uSize, uViewH, uFade, uOpen, uOpenOn, uGrow, uGrowOn, uPulse;
uniform vec3 uOpenC; uniform mat3 uRot;
varying vec3 vCol; varying float vA;
vec3 iri(vec3 n, float k){ float t=dot(n,vec3(.55,.7,.35))*1.6+uTime*.05+k*.3;
  vec3 a=mix(vec3(.93,.62,.76),vec3(.58,.84,.78),.5+.5*sin(t*3.1)); vec3 b=mix(vec3(.70,.66,.93),vec3(.97,.76,.62),.5+.5*sin(t*2.3+1.7));
  return mix(a,b,.5+.5*sin(t*1.7+n.y*2.)); }
void main(){
  float d=aRand*.42+(aSphere.y*.5+.5)*.22; float e=smoothstep(d,d+.5,uMorph*1.18); e=e*e*(3.-2.*e);
  vec3 sp=aSphere*uR*(1.+.035*sin(uTime*1.2+aSphere.y*5.+aRand*6.28)+.08*uAct*sin(uTime*2.6));
  vec3 s=aShape;
  if(uOpenOn>.5){ vec3 q=s-uOpenC; float f=mix(.42,1.08,uOpen); float rr=length(q.xz);
    s=uOpenC+vec3(q.x*f, q.y*mix(.6,1.,uOpen)+(1.-uOpen)*.35*rr, q.z*f); }
  vec3 sh=uRot*(s*uS);
  float dm=length(aDisp);
  float sw=sin(3.14159*e);
  vec3 p=mix(sp,sh,e)+aDisp*e+sw*.22*vec3(sin(aRand*41.+uTime*.7),cos(aRand*23.+uTime*.9)*.6,sin(aRand*17.-uTime*.6));
  float ghost=1.; float edge=0.;
  if(uGrowOn>.5){ edge=exp(-pow((aParam-uGrow)/.03,2.))*step(aParam,uGrow+.02); ghost=mix(1.,max(step(aParam,uGrow),edge)*.97+.03,e); }
  vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
  float px=uSize*(1.+sw*1.2+dm*7.+edge*1.5)*uViewH*projectionMatrix[1][1]*.5/-mv.z;
  gl_PointSize=clamp(px,1.,26.);
  vec3 ic=iri(normalize(aSphere),aRand)*mix(.86,1.,uAct);
  ic=mix(ic,vec3(.42,.12,.26),step(.988,aRand));
  ic=mix(ic,vec3(.96,.38,.55),uDone*step(.95,aRand)*(1.-step(.988,aRand)));
  vec3 shc=mix(color,vec3(.97,.94,.98),.08)+.06*iri(normalize(aShape),aRand);
  shc=mix(shc,vec3(.93,.36,.55),clamp(dm*9.,0.,.85)+edge*.9);
  shc+=uPulse*.15;
  vCol=mix(ic,shc,e); vA=mix(.85,1.,e)*uFade*ghost;
}`;
const POINT_FS = /* glsl */ `varying vec3 vCol; varying float vA;
void main(){ float r=length(gl_PointCoord-.5); if(r>.5) discard; gl_FragColor=vec4(vCol, smoothstep(.5,.16,r)*vA); }`;

// ---------------------------------------------------------------- datos
async function loadCloud(key, meta) {
  const N = meta[key].n; let buf;
  try { const r = await fetch(`data/${key}.bin`); if (!r.ok) throw 0; buf = await r.arrayBuffer(); }
  catch (e) { const t = (await (await fetch(`data/${key}.b64.txt`)).text()).trim(); const b = atob(t); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); buf = u.buffer; }
  const u16 = new Uint16Array(buf, 0, N * 6), col = new Uint8Array(buf, N * 12, N * 3);
  const shape = new Float32Array(N * 3), sphere = new Float32Array(N * 3), color = new Float32Array(N * 3);
  for (let i = 0; i < N * 3; i++) { shape[i] = u16[i] / 65535 * 2.4 - 1.2; sphere[i] = u16[N * 3 + i] / 65535 * 2.4 - 1.2; color[i] = col[i] / 255; }
  return {N, shape, sphere, color, anchors: meta[key].anchors};
}

// ---------------------------------------------------------------- glifo (trazos → símbolo)
// Polilíneas en espacio de glifo [-1,1]². Se dibujan como puntos punteados + línea fina + nodos.
function buildGlyph(parts, size = 0.5) {
  const g = new THREE.Group(); g.userData.reveal = [];
  const add = (pts, color, dot, step, nodes) => {
    if (!pts || pts.length < 2) return;
    // remuestreo uniforme
    const out = [pts[0]]; let acc = 0;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); acc += L; if (acc >= step) { out.push(b); acc = 0; } }
    const pos = new Float32Array(out.length * 3); out.forEach((p, i) => pos.set([p[0] * size, p[1] * size, 0], i * 3));
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({color, size: dot, sizeAttenuation: true, transparent: true, depthWrite: false});
    const P = new THREE.Points(geo, pm); g.add(noRaycast(P));
    const lg = new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p[0] * size, p[1] * size, -0.001)));
    const L = new THREE.Line(lg, new THREE.LineBasicMaterial({color, transparent: true, opacity: 0.35, depthWrite: false})); g.add(noRaycast(L));
    g.userData.reveal.push({geo, n: out.length}, {geo: lg, n: pts.length});
    for (const k of nodes) { const p = pts[k]; const s = nodeSprite(size * 0.13); s.position.set(p[0] * size, p[1] * size, 0.002); g.add(s); }
  };
  if (parts.pulso) add(parts.pulso, 0x7c86c4, size * 0.018, 0.035, parts.pulsoPeaks || []);
  if (parts.gesto) add(parts.gesto, 0xe0567f, size * 0.024, 0.022, [0, parts.gesto.length - 1]);
  if (parts.recorrido) add(parts.recorrido, 0x2c2740, size * 0.022, 0.06, [0, parts.recorrido.length - 1]);
  g.userData.setReveal = (k) => { for (const r of g.userData.reveal) r.geo.setDrawRange(0, Math.max(2, Math.floor(r.n * k))); };
  return g;
}
function normalize2D(pts) {
  if (pts.length < 2) return pts;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const s = 1.6 / Math.max(x1 - x0, y1 - y0, 1e-3), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return pts.map(([x, y]) => [(x - cx) * s, (y - cy) * s]);
}
function ringFromPulse(samples) {
  const n = 180; let src = samples.length >= 8 ? samples : [0.5, 0.7, 0.3, 0.8, 0.4, 0.6, 0.5, 0.5];
  const mn = Math.min(...src), mx = Math.max(...src), rg = Math.max(mx - mn, 1e-3);
  const v = []; for (let i = 0; i < n; i++) { const f = (i / n) * (src.length - 1); const a = Math.floor(f), b = Math.min(src.length - 1, a + 1); v.push(((src[a] * (1 - (f - a)) + src[b] * (f - a)) - mn) / rg); }
  // suavizado + cierre
  const sm = v.map((_, i) => { let s = 0; for (let k = -3; k <= 3; k++) s += v[(i + k + n) % n]; return s / 7; });
  const pts = sm.map((d, i) => { const a = (i / n) * Math.PI * 2; const r = 0.62 + 0.3 * (d - 0.5); return [Math.cos(a) * r, Math.sin(a) * r]; });
  pts.push(pts[0]);
  const peaks = []; for (let i = 0; i < n; i++) if (sm[i] >= sm[(i + n - 1) % n] && sm[i] >= sm[(i + 1) % n] && sm[i] > 0.6 && peaks.length < 6) peaks.push(i);
  return {pts, peaks};
}

// ---------------------------------------------------------------- detector: corchetes 3D
class Bracket extends THREE.LineSegments {
  constructor(color = 0xffffff) {
    const L = 0.22, v = [];
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v.push(sx, sy, 0, sx - sx * L, sy, 0, sx, sy, 0, sx, sy - sy * L, 0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    super(g, new THREE.LineBasicMaterial({color, transparent: true, opacity: 0.9, depthWrite: false, depthTest: false}));
    this.renderOrder = 10; noRaycast(this);
  }
  place(center, w, h) { this.position.copy(center); xb.core.camera.getWorldQuaternion(this.quaternion); this.scale.set(w / 2, h / 2, 1); }
}

// ---------------------------------------------------------------- UI de vidrio
const GLASS = {backgroundColor: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.5)', borderWidth: 1.5, borderRadius: 28};
function chip(title, sub, k = 1) {
  const t = new xb.UIText({text: title, style: {fontSize: 22 * k, color: INK}});
  const s = new xb.UIText({text: sub, style: {fontSize: 16 * k, color: INK2}});
  const card = new xb.UICard({size: {width: 'auto', height: 'auto'}, style: {...GLASS, borderRadius: 18, padding: 14, gap: 2, flexDirection: 'column'}, children: [t, s]});
  card.add(new xb.FaceCamera({mode: 'cylindrical'}));
  card.userData = {t, s}; return card;
}

// ================================================================ pieza (esfera ↔ forma)
class Piece extends THREE.Group {
  constructor(def, cloud, count) {
    super(); this.def = def; this.cloud = cloud; this.M = Math.min(count, cloud.N);
    this.state = 'lock'; this.morph = 0; this.fade = 1; this.lineI = -1; this.trace = null;
    this.setup();
  }
  setup() {
    const {def, cloud, M} = this;
    this.home = new THREE.Vector3(Math.sin(def.ang) * RING_R, NODE_H, -Math.cos(def.ang) * RING_R);
    this.position.copy(this.home);
    this.rot = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationX(def.tilt).multiply(new THREE.Matrix4().makeRotationY(def.spin)));
    const g = new THREE.BufferGeometry();
    const sl = (a) => a.subarray(0, M * 3);
    g.setAttribute('position', new THREE.BufferAttribute(sl(cloud.sphere), 3));
    g.setAttribute('aSphere', new THREE.BufferAttribute(sl(cloud.sphere), 3));
    g.setAttribute('aShape', new THREE.BufferAttribute(sl(cloud.shape), 3));
    g.setAttribute('color', new THREE.BufferAttribute(sl(cloud.color), 3));
    const rnd = new Float32Array(M); for (let i = 0; i < M; i++) rnd[i] = Math.random();
    g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
    this.disp = new Float32Array(M * 3); this.vel = new Float32Array(M * 3);
    this.dispAttr = new THREE.BufferAttribute(this.disp, 3); this.dispAttr.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aDisp', this.dispAttr);
    const param = new Float32Array(M);
    if (def.key === 'sendero') { // avance del sendero desde la huella inicial hacia arriba
      const a0 = cloud.anchors.huella, ax = [-0.7 - a0[0], 0.6 - a0[1], -0.5 - a0[2]], L2 = ax[0] ** 2 + ax[1] ** 2 + ax[2] ** 2;
      for (let i = 0; i < M; i++) param[i] = clamp(((cloud.shape[i * 3] - a0[0]) * ax[0] + (cloud.shape[i * 3 + 1] - a0[1]) * ax[1] + (cloud.shape[i * 3 + 2] - a0[2]) * ax[2]) / L2, 0, 1);
    }
    g.setAttribute('aParam', new THREE.BufferAttribute(param, 1));
    const c = cloud.anchors.carcava || [0, 0, 0];
    this.mat = new THREE.ShaderMaterial({vertexShader: POINT_VS, fragmentShader: POINT_FS, vertexColors: true, transparent: true, depthWrite: true,
      uniforms: {uTime: {value: 0}, uMorph: {value: 0}, uS: {value: def.scale}, uR: {value: SPH_R}, uAct: {value: 0}, uDone: {value: 0}, uSize: {value: 0.0042},
        uViewH: {value: 1000}, uFade: {value: 1}, uOpen: {value: 1}, uOpenOn: {value: 0}, uOpenC: {value: new THREE.Vector3(c[0], c[1], c[2])},
        uGrow: {value: 0}, uGrowOn: {value: 0}, uPulse: {value: 0}, uRot: {value: this.rot}}});
    this.points = noRaycast(new THREE.Points(g, this.mat)); this.points.frustumCulled = false; this.add(this.points);
    // objetivo invisible para apuntar/seleccionar la esfera
    this.hit = new THREE.Mesh(new THREE.SphereGeometry(SPH_R * 1.25, 16, 12), new THREE.MeshBasicMaterial({transparent: true, opacity: 0, depthWrite: false, colorWrite: false}));
    this.add(this.hit);
    // forma en espacio local (para la perturbación de la hakea) + rejilla espacial
    this.local = new Float32Array(M * 3); const v = new THREE.Vector3();
    for (let i = 0; i < M; i++) { v.fromArray(cloud.shape, i * 3).multiplyScalar(def.scale).applyMatrix3(this.rot); v.toArray(this.local, i * 3); }
    if (def.key === 'hakea') this.buildGrid();
    this.label = chip(`${def.id}  ${def.name.toUpperCase()} · ${def.role}`, 'latente', 2.5); this.label.position.set(0, SPH_R + 0.3, 0); this.add(this.label);
    this.bracket = new Bracket(); this.add(this.bracket); this.bracket.visible = false;
  }
  buildGrid() {
    const C = 0.06; this.cell = C; this.grid = new Map();
    for (let i = 0; i < this.M; i++) { const k = this.key3(this.local[i * 3], this.local[i * 3 + 1], this.local[i * 3 + 2]); let a = this.grid.get(k); if (!a) this.grid.set(k, (a = [])); a.push(i); }
  }
  key3(x, y, z) { const C = this.cell; return `${Math.floor(x / C)},${Math.floor(y / C)},${Math.floor(z / C)}`; }
  // Perturbación: empuja los puntos cercanos a la sonda; la red los devuelve con un resorte amortiguado.
  perturb(pLocal, radius, strength, dir) {
    const C = this.cell, r2 = radius * radius; let hits = 0;
    const cx = Math.floor(pLocal.x / C), cy = Math.floor(pLocal.y / C), cz = Math.floor(pLocal.z / C), R = Math.ceil(radius / C);
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) for (let c = -R; c <= R; c++) {
      const arr = this.grid.get(`${cx + a},${cy + b},${cz + c}`); if (!arr) continue;
      for (const i of arr) {
        const j = i * 3; const dx = this.local[j] + this.disp[j] - pLocal.x, dy = this.local[j + 1] + this.disp[j + 1] - pLocal.y, dz = this.local[j + 2] + this.disp[j + 2] - pLocal.z;
        const d2 = dx * dx + dy * dy + dz * dz; if (d2 > r2) continue;
        const w = (1 - d2 / r2) * strength, inv = 1 / Math.sqrt(d2 + 1e-6);
        this.vel[j] += (dx * inv * 1.2 + dir.x * 0.6 + (Math.random() - 0.5) * 0.5) * w;
        this.vel[j + 1] += (dy * inv * 1.2 + dir.y * 0.6 + (Math.random() - 0.5) * 0.5) * w;
        this.vel[j + 2] += (dz * inv * 1.2 + dir.z * 0.6 + (Math.random() - 0.5) * 0.5) * w; hits++;
      }
    }
    if (hits) this.dispActive = true; return hits;
  }
  relax(dt) {
    if (!this.dispActive) return 0;
    const k = 4.2, c = 2.3; let energy = 0; const n = this.M * 3;
    for (let j = 0; j < n; j++) { const v = this.vel[j], d = this.disp[j]; if (v === 0 && d === 0) continue;
      const nv = clamp(v + (-k * d - c * v) * dt, -2.5, 2.5); const nd = d + nv * dt;
      if (Math.abs(nd) < 2e-5 && Math.abs(nv) < 2e-4) { this.vel[j] = 0; this.disp[j] = 0; } else { this.vel[j] = nv; this.disp[j] = nd; energy += nd * nd; } }
    this.dispAttr.needsUpdate = true; if (energy === 0) this.dispActive = false; return energy;
  }
  stagePose() { // delante del usuario, mirando hacia él
    const h = headPos(new THREE.Vector3()), yaw = headYaw(), d = this.def.stageDist;
    const p = new THREE.Vector3(h.x - Math.sin(yaw) * d, clamp(h.y - ({corazones: 0.35, sendero: 0.25}[this.def.key] ?? 0.12), 0.8, 1.7), h.z - Math.cos(yaw) * d);
    const o = new THREE.Object3D(); o.position.copy(p); o.lookAt(h.x, p.y, h.z); return {p, q: o.quaternion.clone()};
  }
}

// ================================================================ experiencia
class Experience extends xb.Script {
  async init() {
    this.t = 0; this.mode = 'loading'; this.cur = -1; this.next = 0; this.dwell = 0; this.visitor = String(Math.floor(1000 + Math.random() * 9000));
    this.traces = {}; this.add(new THREE.HemisphereLight(0xffffff, 0xd8d0e8, 2));
    this.buildWorld();
    this.buildUI();
    const meta = await (await fetch('data/meta.json')).json();
    const count = new URLSearchParams(location.search).has('lite') ? 15000 : /Quest|OculusBrowser/i.test(navigator.userAgent) ? POINTS_XR : POINTS_DESK;
    this.pieces = [];
    for (const def of NODES) { const p = new Piece(def, await loadCloud(def.key, meta), count); this.pieces.push(p); this.add(p); }
    this.buildLinks();
    this.mode = 'hub'; this.say('Lo que se produce a sí mismo', 'Tres piezas te esperan. Mira la esfera activa y selecciónala, o sostén la mirada.', '');
    this.refreshLabels();
    window.__app = this;
  }

  // ------------------------------------------------ mundo: cielo, suelo reactivo, huellas
  buildWorld() {
    this.U = {uTime: {value: 0}};
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: this.U,
      vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float uTime;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=d.y;float a=atan(d.z,d.x);
        vec3 c=mix(vec3(.945,.915,.91),vec3(.86,.855,.925),smoothstep(-.05,.7,h));
        c+=.05*vec3(.95,.45,.65)*smoothstep(.35,1.,sin(a+uTime*.03)*(1.-abs(h)));
        c+=.05*vec3(.35,.85,.65)*smoothstep(.4,1.,sin(a*2.+1.3-uTime*.025)*(1.-abs(h)));
        c+=.04*vec3(.45,.6,.95)*smoothstep(.3,1.,sin(a*3.-2.-uTime*.02)*smoothstep(0.,.6,h));
        gl_FragColor=vec4(c,1.);}`}));
    sky.renderOrder = -3; this.add(noRaycast(sky));
    const STEPS = 12; this.stepArr = Array.from({length: STEPS}, () => new THREE.Vector3(0, 0, -99));
    this.FU = {uTime: this.U.uTime, uUser: {value: new THREE.Vector2()}, uSteps: {value: this.stepArr}, uTint: {value: new THREE.Color(0.95, 0.8, 0.88)}, uPulse: {value: 0},
      uNodes: {value: NODES.map((n) => n.ang)}, uDone: {value: new THREE.Vector3()}, uGlyph: {value: 0}};
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 96), new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: this.FU,
      vertexShader: 'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `uniform float uTime,uPulse,uNodes[3],uGlyph;uniform vec2 uUser;uniform vec3 uSteps[${STEPS}],uTint,uDone;varying vec2 vW;
      void main(){vec2 p=vW;float dc=length(p);float du=length(p-uUser);float an=atan(p.x,-p.y);
        vec3 lil=vec3(.85,.81,.95),mint=vec3(.79,.93,.88),peach=vec3(.99,.87,.81),pink=vec3(.98,.80,.88),sky=vec3(.80,.88,.98);
        float s1=.5+.5*sin(an+uTime*.06+uUser.x*1.4);float s2=.5+.5*sin(dc*.9-uTime*.09+uUser.y*1.4);
        vec3 c=mix(mix(lil,mint,s1),mix(sky,peach,s1),s2);
        c=mix(c,uTint,.3*smoothstep(4.,0.,du));
        c=mix(c,pink,exp(-du*du*4.)*.6);c=mix(c,peach,exp(-du*du*18.)*.6);
        for(int i=0;i<${STEPS};i++){vec3 s=uSteps[i];float age=uTime-s.z;if(age>0.&&age<4.){float r=length(p-s.xy);float w=r-age*.7;
          c+=vec3(1.,.97,.99)*.3*exp(-w*w*120.)*(1.-age/4.);c=mix(c,pink,exp(-r*r*90.)*.5*(1.-age/4.));}}
        float ring=1.-smoothstep(0.,.01,abs(fract(dc*2.+.5)-.5));c=mix(c,vec3(1.),ring*.35*smoothstep(6.,.5,dc));
        for(int i=0;i<3;i++){float d=abs(sin(an-uNodes[i]))*dc;float on=step(0.,cos(an-uNodes[i]))*smoothstep(${RING_R.toFixed(2)}+.2,.3,dc);
          float k=i==0?uDone.x:i==1?uDone.y:uDone.z;c=mix(c,mix(vec3(1.),vec3(.88,.34,.5),k),(1.-smoothstep(0.,.012+.008*k,d))*on*(.35+.35*k));}
        c+=uPulse*.14*vec3(1.,.9,.95)*exp(-du*.8);
        c=mix(c,vec3(.98,.86,.92),uGlyph*.35*exp(-du*du*1.2));
        gl_FragColor=vec4(c,smoothstep(16.,4.,dc));}`}));
    floor.rotation.x = -Math.PI / 2; floor.renderOrder = -2; this.add(noRaycast(floor));
    // huellas punteadas (mapa de presión)
    const FT = []; const sp = 0.0115;
    for (let y = -0.13; y <= 0.13; y += sp) for (let x = -0.06; x <= 0.06; x += sp) {
      const heel = (x / 0.043) ** 2 + ((y + 0.085) / 0.05) ** 2 < 1, mid = (x - 0.012) ** 2 / 0.03 ** 2 + (y / 0.07) ** 2 < 1 && x > -0.005, fore = ((x - 0.004) / 0.05) ** 2 + ((y - 0.055) / 0.045) ** 2 < 1;
      let toe = false; for (const [tx, ty, tr] of [[-0.03, 0.112, 0.017], [-0.008, 0.118, 0.013], [0.012, 0.114, 0.012], [0.028, 0.106, 0.011], [0.042, 0.095, 0.01]]) if ((x - tx) ** 2 + (y - ty) ** 2 < tr * tr) toe = true;
      if (heel || mid || fore || toe) FT.push([x, y, heel ? 1.1 : fore ? 1 : toe ? 0.7 : 0.45]);
    }
    this.FT = FT; this.PRINTS = 32; const n = FT.length * this.PRINTS;
    this.fpPos = new Float32Array(n * 3).fill(-99); this.fpB = new Float32Array(n).fill(-99); this.fpS = new Float32Array(n);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.fpPos, 3)); g.setAttribute('aB', new THREE.BufferAttribute(this.fpB, 1)); g.setAttribute('aS', new THREE.BufferAttribute(this.fpS, 1));
    this.fpU = {uTime: this.U.uTime, uViewH: {value: 1000}};
    const fm = new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: this.fpU,
      vertexShader: 'attribute float aB,aS;uniform float uTime,uViewH;varying float vA;void main(){float age=uTime-aB;vA=clamp(1.-age/14.,0.,1.)*smoothstep(0.,.2,age);vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aS*.007*uViewH*projectionMatrix[1][1]*.5/-mv.z,1.,20.);}',
      fragmentShader: 'varying float vA;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(mix(vec3(1.),vec3(.88,.34,.5),smoothstep(.5,0.,r)*.8),smoothstep(.5,.15,r)*vA);}'});
    this.fp = noRaycast(new THREE.Points(g, fm)); this.fp.frustumCulled = false; this.fp.renderOrder = -1; this.add(this.fp); this.fpGeo = g; this.printIdx = 0;
  }
  placePrint(x, z, yaw, side) {
    const o = this.printIdx * this.FT.length, c = Math.cos(yaw), s = Math.sin(yaw), lat = side * 0.11, t = this.t;
    this.FT.forEach(([px, py, ps], i) => { const lx = px * (side > 0 ? 1 : -1) + lat, ly = -py; this.fpPos.set([x + lx * c + ly * s, 0.004, z - lx * s + ly * c], (o + i) * 3); this.fpB[o + i] = t; this.fpS[o + i] = ps; });
    this.printIdx = (this.printIdx + 1) % this.PRINTS; for (const k of ['position', 'aB', 'aS']) this.fpGeo.attributes[k].needsUpdate = true;
    this.stepArr.unshift(this.stepArr.pop().set(x + c * lat, z - s * lat, t));
  }
  buildLinks() {
    this.links = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => {
      const g = new THREE.BufferGeometry().setFromPoints([this.pieces[a].home, this.pieces[b].home]);
      const l = new THREE.Line(g, new THREE.LineDashedMaterial({color: 0xffffff, dashSize: 0.04, gapSize: 0.06, transparent: true, opacity: 0.8, depthWrite: false}));
      l.computeLineDistances(); this.add(noRaycast(l)); return {l, a, b};
    });
  }

  // ------------------------------------------------ UI: narración que sigue la cabeza
  buildUI() {
    this.uiHead = new xb.UIText({text: '', style: {fontSize: 20, color: HOT}});
    this.uiLine = new xb.UIText({text: '', style: {fontSize: 30, color: INK, lineHeight: 1.25, maxWidth: 560}});
    this.uiHint = new xb.UIText({text: '', style: {fontSize: 18, color: INK2}});
    this.uiProg = new xb.UIText({text: '', style: {fontSize: 18, color: INK2}});
    this.uiBtn = new xb.UIButton({label: 'Siguiente pieza', onClick: () => this.onButton()});
    this.uiBtn.visible = false;
    this.card = new xb.UICard({size: {width: 0.56, height: 'auto'}, style: {...GLASS, padding: 26, gap: 10, flexDirection: 'column'},
      children: [this.uiHead, this.uiLine, this.uiHint, new xb.UIPanel({style: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%'}, children: [this.uiProg, this.uiBtn]})]});
    this.card.add(new xb.FollowHead({offset: new THREE.Vector3(0, -0.46, -0.62), smoothing: 0.05}), new xb.FaceCamera({mode: 'spherical'}));
    this.add(this.card);
    this.focusLabel = chip('', '', 1.3); this.focusLabel.visible = false; this.add(this.focusLabel);
    this.focusBracket = new Bracket(0xe0567f); this.focusBracket.visible = false; this.add(this.focusBracket);
    this.objBracket = new Bracket(0xffffff); this.objBracket.visible = false; this.add(this.objBracket);
  }
  say(head, line, hint, prog = '') {
    if (head !== undefined) this.uiHead.text = head; if (line !== undefined) this.uiLine.text = line; if (hint !== undefined) this.uiHint.text = hint; this.uiProg.text = prog;
  }
  progress(i, n = 5) { return Array.from({length: n}, (_, k) => (k <= i ? '●' : '○')).join(' '); }
  refreshLabels() {
    this.pieces.forEach((p, i) => {
      const st = p.state === 'done' ? `acoplado · trazo ${p.def.trace}` : i === this.next && this.mode === 'hub' ? 'activo · apunta y selecciona' : `latente · ${p.M.toLocaleString('es-CL')} pts`;
      p.label.userData.s.text = st; p.label.visible = this.cur !== i;
    });
  }

  // ------------------------------------------------ entrada
  onSelectStart(event) {
    sound.wake();
    if (this.mode !== 'hub') return;
    const p = this.pieces[this.next]; const c = p.getWorldPosition(new THREE.Vector3());
    const src = event.source?.controller || event.target;
    const ctrls = (xb.core.input?.controllers || []).filter(Boolean);
    const list = src && ctrls.includes(src) ? [src] : ctrls;
    for (const ctl of list) {
      const ray = this.rayOf(ctl); if (!ray) continue;
      const to = c.clone().sub(ray.origin).normalize();
      if (to.dot(ray.direction) > Math.cos(THREE.MathUtils.degToRad(14))) { this.enter(this.next); return; } // 14° de tolerancia
    }
    if (event.target && (event.target === p.hit || event.surface === p.hit)) this.enter(this.next);
  }
  onButton() {
    sound.wake();
    if (this.mode === 'trace') this.leave();
    else if (this.mode === 'symbol-ready') this.layDown();
    else if (this.mode === 'final') this.restart();
  }

  // ------------------------------------------------ flujo
  enter(i) {
    const p = this.pieces[i]; this.cur = i; this.mode = 'arrive'; p.state = 'arrive'; this.dwell = 0;
    const to = p.stagePose(); this.tw = {t: 0, dur: 3.2, p, from: {p: p.position.clone(), q: p.quaternion.clone()}, to, done: () => this.startInteraction()};
    this.FU.uTint.value.setHSL([0.93, 0.42, 0.07][i], 0.7, 0.88); haptic(0.6, 60); sound.open(0.6);
    this.say(`${p.def.id} · ${p.def.name} · ${p.def.concept}`, 'Desplegando…', '', ''); this.refreshLabels();
  }
  startInteraction() {
    const p = this.pieces[this.cur]; this.mode = 'interact'; p.state = 'interact'; this.lineI = 0;
    this.say(undefined, p.def.lines[0], p.def.hint, this.progress(0));
    this.ix = {e: 0, len: 0, trace: [], lastProbe: null, repairedOnce: false, perturbedOnce: false, lastHit: 0, samples: [], sampleT: 0, opened: 0, closed: 0, wasOpen: false, cycles: 0, open: 0.6, prevHead: headPos(new THREE.Vector3()), steps: 0, acc: 0, side: 1, path: [[0, 0]], yLow: 9, yHigh: -9, yDir: 0, lastStepT: 0, startT: this.t};
    if (p.def.key === 'corazones') p.mat.uniforms.uOpenOn.value = 1;
    if (p.def.key === 'sendero') { p.mat.uniforms.uGrowOn.value = 1; p.mat.uniforms.uGrow.value = 0.04; }
  }
  advanceLine(k) {
    const p = this.pieces[this.cur]; if (k <= this.lineI) return; this.lineI = k;
    this.say(undefined, p.def.lines[k], k < 4 ? p.def.hint : '', this.progress(k)); haptic(0.5, 40);
    if (k === 4) this.finishInteraction();
  }
  finishInteraction() {
    const p = this.pieces[this.cur]; const ix = this.ix; this.mode = 'trace'; p.state = 'trace';
    let parts;
    if (p.def.key === 'hakea') parts = {gesto: normalize2D(ix.trace.length > 4 ? ix.trace : [[-1, 0], [0, 0.3], [1, 0]])};
    if (p.def.key === 'corazones') { const r = ringFromPulse(ix.samples); parts = {pulso: r.pts, pulsoPeaks: r.peaks}; }
    if (p.def.key === 'sendero') parts = {recorrido: normalize2D(ix.path)};
    Object.assign(this.traces, parts);
    const g = buildGlyph(parts, 0.32); g.userData.setReveal(0);
    g.position.set(0, 0.05, 0.25); p.add(g); p.glyph = g; this.glyphT = 0;
    sound.trace(); haptic(0.8, 120); this.FU.uPulse.value = 1;
    this.say(undefined, p.def.lines[4], `trazo ${this.cur + 1}/3 · ${p.def.trace}`, this.progress(4));
    this.uiBtn.label = this.cur === 2 ? 'Ver tu símbolo' : 'Siguiente pieza'; this.uiBtn.visible = true;
  }
  leave() {
    const p = this.pieces[this.cur]; this.uiBtn.visible = false; this.mode = 'return';
    p.mat.uniforms.uOpenOn.value = 0; p.mat.uniforms.uGrowOn.value = 0;
    this.tw = {t: 0, dur: 2.6, p, rev: true, from: {p: p.position.clone(), q: p.quaternion.clone()}, to: {p: p.home.clone(), q: new THREE.Quaternion()}, done: () => {
      p.state = 'done'; p.mat.uniforms.uDone.value = 1; this.FU.uDone.value.setComponent(this.cur, 1);
      if (p.glyph) { p.glyph.position.set(0, SPH_R + 0.55, 0); p.glyph.scale.setScalar(0.55); p.glyph.add(new xb.FaceCamera({mode: 'cylindrical'})); }
      const i = this.cur; this.cur = -1; this.next = i + 1;
      if (this.next >= 3) this.buildSymbol(); else { this.mode = 'hub'; this.say('Lo que se produce a sí mismo', `${NODES[this.next].id} · ${NODES[this.next].name} se ha activado`, 'Gira hacia ella y selecciónala, o sostén la mirada', ''); }
      this.links.forEach((L) => { const ok = this.pieces[L.a].state === 'done' && this.pieces[L.b].state === 'done'; if (ok) { L.l.material.color.set(HOT); L.l.material.dashSize = 1; L.l.material.gapSize = 0; } });
      this.refreshLabels();
    }};
    this.refreshLabels();
  }
  // ------------------------------------------------ símbolo final
  buildSymbol() {
    this.mode = 'symbol'; const h = headPos(new THREE.Vector3()), yaw = headYaw();
    this.symbol = buildGlyph(this.traces, 0.42); this.symbol.userData.setReveal(0);
    this.symbol.position.set(h.x - Math.sin(yaw) * 1.0, h.y - 0.1, h.z - Math.cos(yaw) * 1.0); this.symbol.lookAt(h);
    this.add(this.symbol); this.symT = 0; sound.final(); haptic(0.9, 200);
    // los trazos pequeños de cada esfera viajan hacia el símbolo
    this.flying = this.pieces.map((p) => { const g = p.glyph; if (!g) return null; const w = new THREE.Vector3(); g.getWorldPosition(w); p.remove(g); g.position.copy(w); this.add(g); return {g, from: w}; }).filter(Boolean);
    this.say('Tu símbolo', 'Gesto, pulso y recorrido se componen en una sola figura.', 'anillo = pulso · centro = gesto · cruce = recorrido', '');
  }
  layDown() {
    this.uiBtn.visible = false; this.mode = 'laying'; const h = headPos(new THREE.Vector3());
    const o = new THREE.Object3D(); o.rotation.x = -Math.PI / 2;
    this.tw = {t: 0, dur: 3, obj: this.symbol, from: {p: this.symbol.position.clone(), q: this.symbol.quaternion.clone(), s: 1}, to: {p: new THREE.Vector3(h.x, 0.02, h.z), q: o.quaternion.clone(), s: 2.2}, done: () => {
      this.mode = 'final'; this.FU.uGlyph.value = 1; this.uiBtn.label = 'Recomenzar'; this.uiBtn.visible = true;
      this.say(`Tu símbolo · visitante ${this.visitor}`, FINAL_LINES[2], `${FINAL_LINES[0]} ${FINAL_LINES[1]} Mira hacia abajo: tu símbolo quedó a tus pies.`, '');
    }};
  }
  restart() {
    this.uiBtn.visible = false; if (this.symbol) { this.remove(this.symbol); this.symbol = null; }
    this.pieces.forEach((p) => { p.state = 'lock'; p.morph = 0; p.mat.uniforms.uDone.value = 0; p.mat.uniforms.uFade.value = 1; if (p.glyph) { p.glyph.parent?.remove(p.glyph); p.glyph = null; } });
    (this.flying || []).forEach((f) => f.g.parent?.remove(f.g)); this.flying = [];
    this.links.forEach((L) => { L.l.material.color.set(0xffffff); L.l.material.dashSize = 0.04; L.l.material.gapSize = 0.06; });
    this.FU.uDone.value.set(0, 0, 0); this.FU.uGlyph.value = 0; this.traces = {}; this.next = 0; this.cur = -1; this.mode = 'hub';
    this.say('Lo que se produce a sí mismo', 'Tres piezas te esperan.', 'Apunta a la esfera activa y selecciónala', ''); this.refreshLabels();
  }

  // rayo de un control: el de XR Blocks si existe; si no, desde la pose del propio control
  rayOf(ctl) {
    const k = (xb.core.input?.controllers || []).indexOf(ctl);
    const r = k >= 0 ? xb.core.user.getRay?.(k) : null;
    if (r && r.direction.lengthSq() > 0.5 && r.origin.lengthSq() > 1e-6) return r;
    if (!ctl.matrixWorld) return null;
    const o = ctl.getWorldPosition(new THREE.Vector3()); if (o.lengthSq() < 1e-6) return null;
    const d = new THREE.Vector3(0, 0, -1).applyQuaternion(ctl.getWorldQuaternion(new THREE.Quaternion()));
    return new THREE.Ray(o, d);
  }
  // ------------------------------------------------ sondas (manos, controles, rayos)
  probes() {
    const out = []; const input = xb.core.input; const user = xb.core.user;
    const ctrls = input?.controllers || [];
    ctrls.forEach((c, id) => {
      if (!c || c.userData?.connected === false || id === 2) return;   // 2 = mirada (cabeza), no es una mano
      const pos = c.getWorldPosition(new THREE.Vector3()); if (pos.lengthSq() < 1e-6) return;
      out.push({key: 'c' + id, p: pos, r: 0.1});
      if (c.userData?.selected && this.cur >= 0) { // apuntando de lejos: punto del rayo a la distancia de la pieza
        const ray = this.rayOf(c); const P = this.pieces[this.cur];
        if (ray) { const d = ray.origin.distanceTo(P.getWorldPosition(tmpV)); out.push({key: 'r' + id, p: ray.at(d, new THREE.Vector3()), r: 0.12}); }
      }
    });
    const H = user?.hands?.hands; // seguimiento de manos: yemas y muñeca de cada mano visible
    if (H) for (const hI of [0, 1]) { const hand = H[hI]; if (!hand?.visible || !hand.joints) continue;
      for (const [j, r] of [['index-finger-tip', 0.07], ['middle-finger-tip', 0.07], ['wrist', 0.1]]) {
        const jt = hand.joints[j]; if (!jt) continue; const p = jt.getWorldPosition(new THREE.Vector3()); if (p.lengthSq() > 1e-6) out.push({key: `h${hI}${j}`, p, r}); } }
    if (this.debugProbe) out.push({key: 'dbg', p: this.debugProbe.clone(), r: 0.1});
    return out;
  }
  simSweep(dur = 1.2) { // depuración: una mano virtual cruza la pieza activa
    const p = this.pieces[this.cur]; const t0 = performance.now();
    const iv = setInterval(() => { const k = (performance.now() - t0) / 1000 / dur; if (k > 1) { clearInterval(iv); this.debugProbe = null; return; }
      this.debugProbe = new THREE.Vector3(-0.45 + 0.9 * k, 0.15 + 0.18 * Math.sin(k * 6), 0.02).applyMatrix4(p.matrixWorld); }, 16);
  }

  // ------------------------------------------------ interacción por pieza
  updateHakea(p, dt) {
    const ix = this.ix; let anyHit = 0;
    const inv = new THREE.Matrix4().copy(p.matrixWorld).invert();
    for (const pr of this.probes()) {
      const L = pr.p.clone().applyMatrix4(inv); const prev = ix['last_' + pr.key]; ix['last_' + pr.key] = L;
      if (!prev) continue; const mv = L.clone().sub(prev); const sp = mv.length() / Math.max(dt, 1e-3);
      if (sp < 0.15) continue;
      const hits = p.perturb(L, pr.r * 1.3, clamp(sp, 0.3, 2.5) * 0.22, mv.normalize());
      if (hits > 20) { anyHit += hits; ix.e += hits * 0.0004 * clamp(sp, 0.3, 3); const last = ix.trace[ix.trace.length - 1]; const q = [L.x, L.y];
        if (!last || Math.hypot(q[0] - last[0], q[1] - last[1]) > 0.012) { ix.trace.push(q); if (last) ix.len += Math.hypot(q[0] - last[0], q[1] - last[1]); }
        this.focusBracket.visible = true; this.focusBracket.place(pr.p, 0.22, 0.22); this.focusLabel.visible = true; this.focusLabel.position.copy(pr.p).add(tmpV.set(0, 0.18, 0));
        this.focusLabel.userData.t.text = `perturbación · ${clamp(sp / 2, 0.2, 0.99).toFixed(2)}`; this.focusLabel.userData.s.text = `${hits} pts desplazados`; }
    }
    if (anyHit) { ix.lastHit = this.t; if (!ix.perturbedOnce) { ix.perturbedOnce = true; this.advanceLine(1); }
      if (this.t - (ix.lastSnd || 0) > 0.12) { sound.scatter(clamp(anyHit / 1500, 0, 1)); haptic(clamp(anyHit / 1500, 0.15, 0.8), 25); ix.lastSnd = this.t; } }
    const energy = p.relax(dt);
    if (ix.perturbedOnce && energy < 1e-4 && this.t - ix.lastHit > 0.6 && !ix.repairing) {
      if (ix.e > 0.05) { sound.repair(); this.FU.uPulse.value = 0.6; ix.repairs = (ix.repairs || 0) + 1;
        this.focusLabel.userData.t.text = 'se rehízo sola'; this.focusLabel.userData.s.text = 'organización · 1.00';
        if (ix.repairs === 1) this.advanceLine(2); if (ix.repairs >= 2 && ix.len > 0.8) this.advanceLine(3); if (ix.repairs >= 3 && ix.len > 1.4) this.advanceLine(4); }
      ix.repairing = true;
    }
    if (energy > 1e-3) ix.repairing = false;
    if (this.t - ix.lastHit > 1.5) this.focusBracket.visible = false;
    if (this.t - ix.lastHit > 3) this.focusLabel.visible = false;
  }
  updateCorazones(p, dt) {
    const ix = this.ix; const h = headPos(new THREE.Vector3()); const c = p.getWorldPosition(new THREE.Vector3());
    const dist = this.debugDist ?? Math.hypot(h.x - c.x, h.z - c.z); const sp = Math.hypot(h.x - ix.prevHead.x, h.z - ix.prevHead.z) / Math.max(dt, 1e-3); ix.prevHead.copy(h);
    ix.spd = (ix.spd || 0) * 0.85 + sp * 0.15;
    let target = clamp((1.75 - dist) / (1.75 - 0.75), 0, 1);           // cerca = abierto
    target *= clamp(1 - (ix.spd - 0.35) / 0.6, 0.15, 1);               // rápido = recogido
    ix.open += (target - ix.open) * Math.min(1, dt * 1.6);
    p.mat.uniforms.uOpen.value = ix.open;
    ix.sampleT += dt; if (ix.sampleT > 0.1) { ix.sampleT = 0; ix.samples.push(dist); if (ix.samples.length > 600) ix.samples.shift(); }
    if (ix.open > 0.82 && !ix.wasOpen) { ix.wasOpen = true; ix.opened++; sound.open(1); haptic(0.4, 60); this.FU.uPulse.value = 0.5; if (ix.opened === 1) this.advanceLine(1); if (ix.opened >= 2 && ix.closed >= 1) this.advanceLine(3); }
    if (ix.open < 0.42 && ix.wasOpen) { ix.wasOpen = false; ix.closed++; sound.open(0.1); haptic(0.25, 40); if (ix.closed === 1) this.advanceLine(2); }
    if (ix.opened >= 3 && ix.closed >= 2 && this.t - ix.startT > 18) this.advanceLine(4);
    // detector sobre los corazones
    const a = p.cloud.anchors.corazon_b; const w = new THREE.Vector3(a[0], a[1], a[2]).multiplyScalar(p.def.scale).applyMatrix3(p.rot).applyMatrix4(p.matrixWorld);
    this.focusBracket.visible = true; this.focusBracket.place(w, 0.3 * (0.5 + ix.open), 0.3 * (0.5 + ix.open));
    this.focusLabel.visible = true; this.focusLabel.position.copy(w).add(tmpV.set(0, 0.28, 0));
    this.focusLabel.userData.t.text = `estructura · apertura ${Math.round(ix.open * 100)}%`; this.focusLabel.userData.s.text = `organización · 1.00 · tú a ${dist.toFixed(1)} m`;
  }
  updateSendero(p, dt) {
    const ix = this.ix; const h = headPos(new THREE.Vector3());
    const dh = Math.hypot(h.x - ix.prevHead.x, h.z - ix.prevHead.z); ix.acc += dh;
    // paso en el lugar: oscilación vertical de la cabeza
    let step = false; const y = h.y;
    if (ix.yDir >= 0) { if (y > ix.yHigh) ix.yHigh = y; else if (ix.yHigh - y > 0.012) { ix.yDir = -1; ix.yLow = y; } }
    else { if (y < ix.yLow) ix.yLow = y; else if (y - ix.yLow > 0.012) { ix.yDir = 1; ix.yHigh = y; if (this.t - ix.lastStepT > 0.28) step = true; } }
    if (ix.acc > 0.42) { ix.acc = 0; step = true; }
    if (this.keySteps > 0 && this.t - ix.lastStepT > 0.25) { this.keySteps--; step = true; }
    ix.prevHead.copy(h);
    if (step && this.t - ix.lastStepT > 0.25) {
      ix.lastStepT = this.t; ix.steps++; ix.side *= -1; const yaw = headYaw();
      this.placePrint(h.x, h.z, yaw, ix.side); const last = ix.path[ix.path.length - 1];
      const sway = (h.x - (ix.h0 ||= h.clone()).x) * Math.cos(yaw) - (h.z - ix.h0.z) * Math.sin(yaw); // balanceo lateral real
      ix.path.push([last[0] - Math.sin(yaw) * 0.085 + ix.side * 0.012 + sway * 0.08, last[1] + Math.cos(yaw) * 0.085]);
      sound.step(ix.steps); haptic(0.35, 30); p.mat.uniforms.uPulse.value = 0.5;
      const k = ix.steps; if (k === 3) this.advanceLine(1); if (k === 8) this.advanceLine(2); if (k === 12) { this.advanceLine(3); this.FU.uPulse.value = 1; } if (k >= STEPS_GOAL) this.advanceLine(4);
    }
    const target = 0.04 + 0.97 * clamp(ix.steps / STEPS_GOAL, 0, 1);
    const u = p.mat.uniforms; u.uGrow.value += (target - u.uGrow.value) * Math.min(1, dt * 3); u.uPulse.value *= Math.pow(0.1, dt);
    this.focusLabel.visible = true; this.focusLabel.position.copy(p.getWorldPosition(tmpV)).add(tmpV2.set(0, 0.7, 0));
    this.focusLabel.userData.t.text = `camino ${Math.round(clamp(ix.steps / STEPS_GOAL, 0, 1) * 100)}% · ${ix.steps} pasos`; this.focusLabel.userData.s.text = ix.steps < STEPS_GOAL ? 'registrando recorrido…' : 'recorrido completo';
  }

  // ------------------------------------------------ bucle
  update() {
    const now = performance.now(); const dt = Math.min(0.05, this._last ? (now - this._last) / 1000 : 1 / 72); this._last = now; this.t += dt; this.U.uTime.value = this.t;
    if (!this.pieces) return;
    const r = xb.core.renderer; let vh = 1000;
    if (r.xr?.isPresenting) { const cams = r.xr.getCamera()?.cameras; vh = cams?.[0]?.viewport?.w || 1832; } else vh = r.getContext().drawingBufferHeight;
    this.fpU.uViewH.value = vh;
    const h = headPos(new THREE.Vector3()); this.FU.uUser.value.set(h.x, h.z); this.FU.uPulse.value *= Math.pow(0.35, dt);
    // pasos reales también en el centro (el suelo responde a los pies todo el tiempo)
    if (this.mode === 'hub' || this.mode === 'final') { this._acc = (this._acc || 0) + (this._ph ? Math.hypot(h.x - this._ph.x, h.z - this._ph.z) : 0); this._ph = h.clone(); this._side ||= 1;
      if (this._acc > 0.45) { this._acc = 0; this._side *= -1; this.placePrint(h.x, h.z, headYaw(), this._side); } }
    // interpolaciones
    if (this.tw) { const tw = this.tw; tw.t = Math.min(1, tw.t + dt / tw.dur); const k = ease(tw.t);
      if (tw.p) { tw.p.position.lerpVectors(tw.from.p, tw.to.p, k); tw.p.quaternion.slerpQuaternions(tw.from.q, tw.to.q, k); tw.p.morph = tw.rev ? 1 - Math.min(1, tw.t * 1.2) : Math.max(0, (tw.t - 0.15) / 0.85); }
      if (tw.obj) { tw.obj.position.lerpVectors(tw.from.p, tw.to.p, k); tw.obj.quaternion.slerpQuaternions(tw.from.q, tw.to.q, k); tw.obj.scale.setScalar(tw.from.s + (tw.to.s - tw.from.s) * k); }
      if (tw.t >= 1) { const d = tw.done; this.tw = null; d(); } }
    // piezas
    this.pieces.forEach((p, i) => {
      const u = p.mat.uniforms; u.uTime.value = this.t; u.uViewH.value = vh; u.uMorph.value = p.morph;
      const act = (this.mode === 'hub' && i === this.next) || i === this.cur ? 1 : 0; u.uAct.value += (act - u.uAct.value) * Math.min(1, dt * 3);
      if (p.state === 'lock' || p.state === 'done') { p.rotation.y += dt * (p.state === 'done' ? 0.05 : 0.15); p.position.y = NODE_H + Math.sin(this.t * 0.6 + i * 2) * 0.03; }
      u.uFade.value += ((p.state === 'trace' ? 0.18 : 1) - u.uFade.value) * Math.min(1, dt * 2);
      u.uPulse.value *= Math.pow(0.2, dt);
      p.hit.visible = this.mode === 'hub';
      // corchete del detector sobre cada esfera en el centro
      p.bracket.visible = this.mode === 'hub' && p.state !== 'arrive';
      if (p.bracket.visible) { p.bracket.material.color.set(p.state === 'done' ? HOT : i === this.next ? INK : '#ffffff'); p.bracket.place(tmpV.set(0, 0, 0), SPH_R * 2.3, SPH_R * 2.3); p.bracket.position.set(0, 0, 0); p.bracket.quaternion.premultiply(tmpQ.copy(p.quaternion).invert()); }
      if (p.glyph && p.state === 'trace') { this.glyphT += dt / 2.5; p.glyph.userData.setReveal(clamp(this.glyphT, 0, 1)); }
    });
    // mirada sostenida sobre la esfera activa (alternativa al gatillo/pellizco)
    if (this.mode === 'hub' && this.next < 3 && this.t > 6) {
      const p = this.pieces[this.next]; const to = p.getWorldPosition(new THREE.Vector3()).sub(h).normalize(); const fwd = xb.core.camera.getWorldDirection(new THREE.Vector3());
      if (fwd.dot(to) > 0.975) { this.dwell += dt * (this.armed ? 1 : 0); if (fwd.dot(to) < 0.99) this.armed = true; p.mat.uniforms.uPulse.value = Math.max(p.mat.uniforms.uPulse.value, this.dwell / 2); if (this.dwell > 2.0) this.enter(this.next); } else { this.dwell = Math.max(0, this.dwell - dt); this.armed = true; }
    }
    // interacción activa
    if (this.mode === 'interact') { const p = this.pieces[this.cur];
      if (p.def.key === 'hakea') this.updateHakea(p, dt); else if (p.def.key === 'corazones') this.updateCorazones(p, dt); else this.updateSendero(p, dt);
      // corchete del objeto completo
      this.objBracket.visible = true; const c = p.getWorldPosition(new THREE.Vector3()); this.objBracket.place(c, p.def.scale * 2.2, p.def.scale * 2.0); }
    else { this.objBracket.visible = false; if (this.mode !== 'trace') { this.focusBracket.visible = false; this.focusLabel.visible = false; } }
    if (this.mode === 'trace') { this.focusBracket.visible = false; }
    // trazos viajando y símbolo componiéndose
    if (this.mode === 'symbol' && this.symbol) {
      this.symT += dt; const k = clamp(this.symT / 4, 0, 1); this.symbol.userData.setReveal(ease(k));
      this.flying.forEach((f) => { f.g.position.lerpVectors(f.from, this.symbol.position, ease(k)); f.g.scale.setScalar(0.55 * (1 - k)); });
      if (k >= 1) { this.flying.forEach((f) => f.g.parent?.remove(f.g)); this.flying = []; this.mode = 'symbol-ready'; this.uiBtn.label = 'Dejarlo en el suelo'; this.uiBtn.visible = true; }
    }
    if (this.symbol && (this.mode === 'final')) this.symbol.rotation.z += dt * 0.03;
  }
}

// ---------------------------------------------------------------- arranque
const IS_HEADSET = /OculusBrowser|Quest|Pico|Wolvic|VR/i.test(navigator.userAgent);
const options = new xb.Options();
if (IS_HEADSET) options.formFactor = 'vr';   // en el visor nunca abrir el simulador
options.enableVR();            // Quest 2: VR inmersivo con nuestro cielo y suelo
Object.assign(options.xrButton, {startText: 'Entrar en VR', endText: 'Salir de VR', invalidText: 'Este navegador no puede abrir VR', startSimulatorText: 'Abrir simulador'});
options.webxrOptionalFeatures = ['local-floor'];   // Quest 2: sin 'bounded-floor' ni 'unbounded'
options.enableHands();         // manos (opcional) + controles
options.enableReticles();
// simulador de escritorio: sin la sala por defecto (nuestro mundo ya tiene cielo y suelo)
options.simulator.environments = [{name: 'Tres esferas', manifestPath: 'sim.json'}];
options.simulator.renderToRenderTexture = false;
options.setAppTitle?.('Lo que se produce a sí mismo');
options.setAppDescription?.('Tres piezas, tres gestos, un símbolo. Ponte de pie, con 2 × 2 m libres. Usa los controles o tus manos.');
const app = new Experience();
xb.add(app);
// teclado en el simulador: F = un paso
addEventListener('keydown', (e) => { if (e.key === 'f' || e.key === 'F') app.keySteps = (app.keySteps || 0) + 1; sound.wake(); });
addEventListener('pointerdown', () => sound.wake());
// diagnóstico visible en la página (útil en el Quest): errores y estado de WebXR
const diag = document.getElementById('diag'); const DEBUG = new URLSearchParams(location.search).has('debug');
// el Quest puede "ofrecer" una sesión con su propio botón; la desactivamos para usar solo la nuestra
try { if (navigator.xr && 'offerSession' in navigator.xr) Object.defineProperty(navigator.xr, 'offerSession', {value: undefined, configurable: true}); } catch (e) {}
const note = (t) => { if (diag) diag.textContent = (diag.textContent + '\n' + t).split('\n').slice(-8).join('\n'); };
addEventListener('error', (e) => note('error: ' + (e.message || e.error)));
addEventListener('unhandledrejection', (e) => note('error: ' + (e.reason?.message || e.reason)));
const _err = console.error.bind(console); console.error = (...a) => { _err(...a); if (String(a[0]).includes('session')) note(String(a[0]) + ' ' + (a[1]?.message || a[1] || '')); };
if (DEBUG && navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then((ok) => note(`WebXR immersive-vr: ${ok ? 'sí' : 'no'} · ${IS_HEADSET ? 'visor' : 'escritorio'}`));
// Inicio de VR a prueba de Quest 2: prueba configuraciones de menos a más simples
// y, si no hay suelo ('local-floor'), usa 'local' bajando el origen 1,6 m.
async function startXR(mgr) {
  if (mgr.currentSession || mgr.waitingForXRSession) return;
  mgr.waitingForXRSession = true; sound.wake();
  const configs = [{optionalFeatures: ['local-floor', 'hand-tracking']}, {optionalFeatures: ['local-floor']}, {}];
  let session = null, lastErr = null;
  for (const cfg of configs) {
    try { session = await navigator.xr.requestSession('immersive-vr', cfg); break; }
    catch (e) { lastErr = e; note(`VR ${JSON.stringify(cfg.optionalFeatures || [])}: ${e.name} ${e.message}`); if (e.name !== 'NotSupportedError') break; }
  }
  mgr.waitingForXRSession = false;
  if (!session) { mgr.dispatchEvent({type: 'sessionerror', error: lastErr}); return; }
  const r = xb.core.renderer; let floor = true;
  try { await session.requestReferenceSpace('local-floor'); r.xr.setReferenceSpaceType('local-floor'); }
  catch (e) { floor = false; r.xr.setReferenceSpaceType('local'); note('VR: sin local-floor, uso local'); }
  await mgr.onSessionStartedInternal(session);
  if (!floor && r.xr.getReferenceSpace?.()) {
    const base = r.xr.getReferenceSpace();
    r.xr.setReferenceSpace(base.getOffsetReferenceSpace(new XRRigidTransform({x: 0, y: -1.6, z: 0})));
  }
  if (DEBUG) note('VR iniciado · ' + (session.enabledFeatures || []).join(', '));
}
Promise.resolve(xb.init(options)).then(() => {
  const mgr = xb.core.webXRSessionManager;
  if (mgr) mgr.startSession = () => { startXR(mgr).catch((e) => { mgr.waitingForXRSession = false; note('VR: ' + e.message); mgr.dispatchEvent({type: 'sessionerror', error: e}); }); };
});
