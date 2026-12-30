import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { edges, nodes, type Kind } from "./graph";
import { signals } from "./signals";

const COLOR: Record<Kind, number> = { core: 0xffffff, project: 0x52d6ff, role: 0x9d8cff, skill: 0x4f7dff, proof: 0xffb454 };
const SIZE: Record<Kind, number> = { core: 1.7, project: 1.25, role: 0.8, skill: 0.32, proof: 1 };

export function createScene(canvas: HTMLCanvasElement, labelRoot: HTMLElement, onPick: (id: string) => void) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04050b);
  scene.fog = new THREE.FogExp2(0x04050b, 0.011);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.75, 0.6, 0.2));
  composer.addPass(new OutputPass());

  const wire = (geo: THREE.BufferGeometry, color: number, opacity: number) =>
    new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  const ball = (r: number, color: number) =>
    new THREE.Mesh(new THREE.SphereGeometry(r, 24, 24), new THREE.MeshBasicMaterial({ color }));
  const cloud = (count: number, make: (i: number) => THREE.Vector3, color: number, size: number, opacity = 1) =>
    new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: count }, (_, i) => make(i))),
      new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false }),
    );
  const ring = (r: number, color: number, opacity: number) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 8, 128), new THREE.MeshBasicMaterial({ color, transparent: true, opacity }));
    m.rotation.x = Math.PI / 2.3;
    return m;
  };

  const spinners: { o: THREE.Object3D; speed: number }[] = [];
  const groups = new Map<string, THREE.Group>();

  for (const n of nodes) {
    const g = new THREE.Group();
    g.position.set(...n.pos);
    const c = COLOR[n.kind], s = SIZE[n.kind];
    g.add(ball(s * 0.42, c));
    const spin = new THREE.Group();
    g.add(spin);
    // Each project has its own shape, drawn from what it is.
    if (n.id === "neev") {
      spin.add(wire(new THREE.IcosahedronGeometry(s * 1.6, 1), c, 0.35), ring(s * 2.6, 0x52d6ff, 0.5), ring(s * 3.3, 0xffb454, 0.25));
    } else if (n.id === "election") {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const slip = wire(new THREE.PlaneGeometry(0.7, 1.1), c, 0.8);
        slip.position.set(Math.cos(a) * 3, Math.sin(a * 3) * 0.35, Math.sin(a) * 3);
        slip.rotation.y = -a;
        spin.add(slip);
      }
    } else if (n.id === "students") {
      for (let i = -2; i <= 2; i++) {
        const disc = wire(new THREE.CylinderGeometry(2.1, 2.1, 0.45, 40), c, 0.75);
        disc.position.y = i * 0.8;
        spin.add(disc);
      }
    } else if (n.id === "studio") {
      ([[5, 3.2, 0], [4.2, 2.7, 1.3], [3.4, 2.2, 2.6]] as const).forEach(([w, h, z]) => {
        const frame = wire(new THREE.PlaneGeometry(w, h), c, 0.85);
        frame.position.z = z - 1.3;
        spin.add(frame);
      });
    } else if (n.kind === "proof") {
      const count = n.id === "creds" ? 17 : 6; // one light per certificate
      for (let i = 0; i < count; i++) {
        const a = i * 2.399, r = 1.7 + (i % 4) * 0.55;
        const gem = wire(new THREE.OctahedronGeometry(0.32), c, 0.95);
        gem.position.set(Math.cos(a) * r, ((i / count) - 0.5) * 3.4, Math.sin(a) * r);
        spin.add(gem);
      }
    } else if (n.kind === "role") {
      spin.add(wire(new THREE.OctahedronGeometry(s * 2), c, 0.6));
    } else {
      spin.add(wire(new THREE.IcosahedronGeometry(s * 2.2, 0), c, 0.4));
    }
    scene.add(g);
    groups.set(n.id, g);
    spinners.push({ o: spin, speed: n.kind === "skill" ? 0.4 : n.id === "studio" ? 0 : 0.12 });
  }

  const links = edges.map(([a, b]) => {
    const from = groups.get(a)!.position, to = groups.get(b)!.position;
    const mid = from.clone().add(to).multiplyScalar(0.5).add(new THREE.Vector3(0, from.distanceTo(to) * 0.14, 0));
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)),
      new THREE.LineBasicMaterial({ color: 0x3f6bd8, transparent: true, opacity: 0.25 }),
    );
    const pulse = ball(0.13, 0xbfefff);
    scene.add(line, pulse);
    return { a, b, curve, line, pulse, offset: Math.random() };
  });

  const rand = (s: number) => (Math.random() - 0.5) * s;
  const dust = cloud(2600, () => new THREE.Vector3(rand(170), rand(110), rand(170)), 0x8fa6ff, 0.16, 0.55);
  const floor = new THREE.GridHelper(220, 70, 0x1b2a55, 0x0e1530);
  floor.position.y = -20;
  scene.add(dust, floor);

  // One star for each approved visitor message.
  if (signals.length) scene.add(cloud(signals.length, (i) => new THREE.Vector3(Math.cos(i * 2.4) * 11, 4 + (i % 5) * 2, Math.sin(i * 2.4) * 11), 0xffffff, 0.9));

  const paint = (g: THREE.Object3D, red: boolean) => g.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
    if (!m?.color) return;
    m.userData.base ??= m.color.getHex();
    m.color.setHex(red ? 0xff3b4e : m.userData.base);
  });

  const labels = nodes.map((n) => {
    const el = document.createElement("button");
    el.className = `tag tag-${n.kind}`;
    el.textContent = n.label;
    el.tabIndex = -1;
    el.onclick = () => onPick(n.id);
    labelRoot.appendChild(el);
    return { n, el };
  });

  let focus = "neev", overview = false, lit: Set<string> | null = null, aside = false, secret: THREE.Group | null = null;
  let only: Set<string> | null = null, alert = new Set<string>();
  let dragYaw = 0, dragPitch = 0, zoom = 1, w = 1, h = 1;
  const look = new THREE.Vector3(), eye = new THREE.Vector3(30, 26, 90);
  const v = new THREE.Vector3();

  const resize = () => {
    w = window.innerWidth; h = window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
  };
  resize();
  window.addEventListener("resize", resize);

  const neighbours = (id: string) => new Set([id, ...edges.filter((e) => e.includes(id)).flat()]);

  const clock = new THREE.Clock();
  let raf = 0, shiftX = 0, shiftY = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    const k = still ? 1 : 1 - Math.exp(-dt * 2.4);
    const wide = w > 860;
    const target = overview ? v.set(0, 0, -6) : groups.get(focus)!.position;
    const base = overview ? (wide ? 64 : 122) : focus === "neev" ? (wide ? 30 : 38) : (wide ? 19 : 27);
    const idle = still ? 0 : Math.sin(t * 0.13) * 0.16;
    const yaw = 0.35 + idle + dragYaw + (focus === "students" ? -0.7 : focus === "election" ? 0.45 : 0);
    const pitch = Math.max(-1.1, Math.min(1.2, 0.26 + dragPitch));
    const dist = base * zoom;
    look.lerp(target, k);
    eye.lerp(new THREE.Vector3(
      target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
      target.y + Math.sin(pitch) * dist,
      target.z + Math.cos(yaw) * Math.cos(pitch) * dist,
    ), k);
    camera.position.copy(eye);
    camera.lookAt(look);
    // Move the subject clear of the text: right on wide screens, up on phones.
    shiftX += ((!wide || (overview && !aside) ? 0 : -w * (aside ? 0.18 : 0.22)) - shiftX) * k;
    shiftY += ((wide || (overview && !aside) ? 0 : h * 0.3) - shiftY) * k;
    camera.setViewOffset(w, h, shiftX, shiftY, w, h);

    if (!still) {
      spinners.forEach((s) => (s.o.rotation.y += s.speed * dt));
      dust.rotation.y += dt * 0.006;
    }
    const hot = lit ?? neighbours(focus);
    const all = !lit && (overview || focus === "neev");
    links.forEach((l) => {
      const on = lit ? lit.has(l.a) && lit.has(l.b) : all || l.a === focus || l.b === focus;
      (l.line.material as THREE.LineBasicMaterial).opacity = on ? 0.6 : 0.08;
      (l.line.material as THREE.LineBasicMaterial).color.set(lit && on ? 0xffb454 : 0x3f6bd8);
      l.pulse.visible = on && !still;
      l.curve.getPoint((t * 0.22 + l.offset) % 1, l.pulse.position);
    });
    groups.forEach((g, id) => g.scale.setScalar(!lit ? 1 : hot.has(id) ? 1.8 : 0.3));
    groups.forEach((g, id) => {
      // A skill appears once the work that used it has appeared.
      g.visible = !only || only.has(id) || edges.some(([a, b]) => b === id && a !== "neev" && only!.has(a));
      if (alert.has(id)) g.scale.setScalar(still ? 2 : 2 + Math.sin(t * 8) * 0.35);
    });
    links.forEach((l) => {
      const shown = groups.get(l.a)!.visible && groups.get(l.b)!.visible;
      l.line.visible = shown;
      if (!shown) l.pulse.visible = false;
    });
    if (secret && !still) secret.rotation.y += dt * 0.8;

    camera.updateMatrixWorld();
    for (const { n, el } of labels) {
      v.copy(groups.get(n.id)!.position);
      v.y -= SIZE[n.kind] * (n.kind === "skill" ? 3 : 2.6);
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      let show = v.z < 1 && (lit ? hot.has(n.id) : overview ? wide || n.kind === "project" || n.kind === "proof" : hot.has(n.id) && n.id !== "neev");
      el.classList.toggle("tag-hot", !!lit && hot.has(n.id));
      if (!overview && wide && x < w * 0.46) show = false;
      if (!overview && !wide && y > h * 0.45) show = false;
      if (only && !groups.get(n.id)!.visible) show = false;
      if (alert.size) show = alert.has(n.id);
      el.classList.toggle("tag-alert", alert.has(n.id));
      el.style.display = show ? "" : "none";
      el.style.transform = `translate(-50%, 0) translate(${x}px, ${y}px)`;
    }
    composer.render();
  };
  frame();

  return {
    focus(id: string) { if (id !== focus) { focus = id; dragYaw = 0; dragPitch = 0; } },
    setOverview(on: boolean) { overview = on; dragYaw = 0; dragPitch = 0; zoom = 1; },
    light(ids: string[] | null) { lit = ids && ids.length ? new Set(ids) : null; },
    aside(on: boolean) { aside = on; },
    only(ids: string[] | null) { only = ids && new Set(ids); },
    alert(ids: string[]) {
      const next = new Set(ids);
      groups.forEach((g, id) => { if (alert.has(id) !== next.has(id)) paint(g, next.has(id)); });
      alert = next;
    },
    /** The reward for finishing the challenge: a gold node appears above the centre. */
    unlock() {
      if (!secret) {
        secret = new THREE.Group();
        secret.position.set(0, 9, 0);
        secret.add(ball(0.8, 0xffd36b), wire(new THREE.TorusKnotGeometry(2, 0.45, 80, 8), 0xffd36b, 0.6));
        scene.add(secret);
      }
      groups.set("secret", secret);
    },
    drag(dx: number, dy: number) { dragYaw -= dx * 0.005; dragPitch += dy * 0.004; },
    zoomBy(f: number) { zoom = Math.max(0.55, Math.min(1.8, zoom * f)); },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      labels.forEach((l) => l.el.remove());
      composer.dispose();
      renderer.dispose();
    },
  };
}
