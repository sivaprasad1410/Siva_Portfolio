import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function mount(
  host: HTMLElement,
  light: boolean,
  quality: string,
  intro: () => boolean,
  done: () => void,
) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: quality !== "Eco",
  });
  const canvas = renderer.domElement;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 50);
  camera.position.z = 12;
  const core = new T.Group();
  scene.add(core);
  const layers: T.Group[] = [];
  const metal = (color: number, metalness = 0.6) =>
    new T.MeshStandardMaterial({ color, roughness: 0.33, metalness });
  const led = (color: number) => new T.MeshBasicMaterial({ color });
  const rim = metal(light ? 0xfaf8ff : 0x736579),
    black = metal(light ? 0xede4eb : 0x231c2b, 0.34),
    silver = metal(0xd3c6d5),
    red = led(0xff214d),
    white = led(0xffdfeb);
  const glass = new T.MeshPhongMaterial({
    color: light ? 0xdff9ff : 0x67bdda,
    specular: 0xffffff,
    shininess: 95,
    transparent: true,
    opacity: light ? 0.22 : 0.16,
    depthWrite: false,
  });
  function plate(
    g: T.Group,
    w: number,
    h: number,
    z: number,
    m: T.Material,
    r = 0.06,
  ) {
    const a = new T.Mesh(new RoundedBoxGeometry(w, w, h, 2, r), m);
    a.position.z = z;
    g.add(a);
  }
  for (let i = 0; i < 5; i++) {
    const g = new T.Group();
    layers.push(g);
    core.add(g);
    const w = [4.48, 4.32, 4.18, 4.42, 3.76][i];
    plate(g, w, 0.22, 0, i === 1 || i === 3 ? glass : i === 0 ? rim : black);
    plate(
      g,
      w - 0.08,
      0.046,
      0.119,
      i === 2 ? white : i === 3 ? led(0x55dfff) : red,
    );
    plate(g, w - 0.05, 0.042, 0.158, i === 2 ? red : black);
    const pins: T.BufferGeometry[] = [];
    for (let side = 0; side < 4; side++)
      for (let j = -17; j <= 17; j++) {
        let p = new T.BoxGeometry(
          j % 6 === 0 ? 0.08 : 0.045,
          i === 0 ? 0.42 : 0.15,
          0.108,
        );
        p.translate(j * 0.111, w / 2, -0.01).rotateZ((side * Math.PI) / 2);
        pins.push(p);
      }
    g.add(new T.Mesh(mergeGeometries(pins), i === 2 ? red : silver));
    pins.forEach((p) => p.dispose());
  }
  const top = layers[4];
  plate(top, 3.74, 0.17, 0.23, rim);
  plate(top, 3.56, 0.07, 0.32, red);
  plate(top, 3.51, 0.095, 0.359, black);
  plate(top, 3.68, 0.13, 0.49, glass);
  const seal = new T.LineSegments(
    new T.EdgesGeometry(new T.BoxGeometry(3.59, 3.59, 0.12)),
    new T.LineBasicMaterial({
      color: 0xb9f7ff,
      transparent: true,
      opacity: 0.6,
    }),
  );
  seal.position.z = 0.49;
  top.add(seal);
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const ctx = c.getContext("2d")!;
  let gradient = ctx.createLinearGradient(0, 0, 900, 1000);
  (light
    ? ["#fff", "#cdc3d2", "#fff", "#c3bbcd"]
    : ["#716376", "#251d2b", "#100e17", "#413043"]
  ).forEach((v, i) => gradient.addColorStop(i / 3, v));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 1024; i++) {
    ctx.fillStyle = "rgba(255,255,255," + ((i * 17) % 43) / 850 + ")";
    ctx.fillRect(0, i, 1024, 1);
  }
  ctx.strokeStyle = light ? "#806878" : "#ad94a5";
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 964, 964);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "#ff4264";
    ctx.fillRect(39, 39, 110, 9);
    ctx.fillRect(39, 39, 9, 110);
    for (let j = 0; j < 34; j++) {
      ctx.fillStyle = j % 5 ? "#a096ac" : "#ff4264";
      ctx.fillRect(185 + j * 19, 46, 5, j % 5 ? 12 : 26);
    }
    ctx.translate(1024, 0);
    ctx.rotate(Math.PI / 2);
  }
  ctx.fillStyle = light ? "#8f1437" : "#fff4fb";
  ctx.textAlign = "center";
  ctx.font = "bold 32px monospace";
  ctx.fillText("J A V A   /   C O R E   0 6", 512, 793);
  ctx.strokeStyle = light ? "#773349" : "#8fefff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(370, 690);
  ctx.lineTo(470, 690);
  ctx.lineTo(500, 640);
  ctx.lineTo(530, 720);
  ctx.lineTo(554, 690);
  ctx.lineTo(660, 690);
  ctx.stroke();
  ctx.save();
  ctx.translate(240, 340);
  ctx.scale(5, 5);
  ctx.shadowColor = "#ff1749";
  ctx.shadowBlur = 38;
  ctx.fill(
    new Path2D(
      "M59 4H17L5 15v19h33v8H4L0 55h42l11-10V22H20v-6h35zM63 4h39l8 9v18L99 41H77v14H62V28h33V17H63z",
    ),
  );
  ctx.restore();
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  const face = new T.Mesh(
    new T.PlaneGeometry(3.39, 3.39),
    new T.MeshBasicMaterial({ map: tex }),
  );
  face.position.z = 0.409;
  top.add(face);
  const illumination = (
    color: number,
    x: number,
    y: number,
    z: number,
    power: number,
  ) => {
    const l = new T.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  };
  scene.add(new T.AmbientLight(0xffeaff, 1.1));
  illumination(0xfffaff, 0, 4, 4, 3);
  illumination(0xb694ff, 4, 1, -2, 5);
  const key = illumination(0xff1444, -3, -2, 1, 6);
  const circuits: number[] = [];
  for (let i = 0; i < 4; i++)
    for (let j = -14; j <= 14; j++) {
      const line = [
        [j * 0.13, 2.1],
        [j * 0.13, 2.6 + ((j * j) % 7) * 0.14],
        [j * 0.23, 2.6 + ((j * j) % 7) * 0.14 + Math.abs(j * 0.1)],
        [j * 0.23, 7],
      ];
      for (let k = 1; k < 4; k++)
        for (let n = k - 1; n <= k; n++)
          circuits.push(
            ...new T.Vector3(...line[n], -1.35)
              .applyAxisAngle(new T.Vector3(0, 0, 1), (i * Math.PI) / 2)
              .toArray(),
          );
    }
  core.add(
    new T.LineSegments(
      new T.BufferGeometry().setAttribute(
        "position",
        new T.Float32BufferAttribute(circuits, 3),
      ),
      new T.LineBasicMaterial({
        color: 0xff4161,
        transparent: true,
        opacity: 0.27,
      }),
    ),
  );
  // Moving pulses follow a subset of the etched traces in chip space.
  const paths = Array.from(
    { length: 24 },
    (_, i) => Math.floor((i * 116) / 24) * 18,
  );
  const pulsePosition = new T.BufferAttribute(
    new Float32Array(paths.length * 3),
    3,
  );
  const pulses = new T.Points(
    new T.BufferGeometry().setAttribute("position", pulsePosition),
    new T.PointsMaterial({ size: 0.054, color: 0x79fbff }),
  );
  pulses.frustumCulled = false;
  core.add(pulses);
  // One deterministic graph, two draw calls. The scroll position controls
  // the transition in both directions without allocating objects per frame.
  const network = new T.Group();
  const vertices: T.Vector3[] = [];
  const edges: T.Vector3[] = [];
  const n = quality === "Eco" ? 72 : 144;
  for (let i = 0; i < n; i++) {
    const h = 1 - (2 * (i + 0.5)) / n,
      angle = i * 2.399963,
      radius = Math.sqrt(1 - h * h);
    const v = new T.Vector3(
      radius * Math.cos(angle),
      h,
      radius * Math.sin(angle),
    );
    v.multiplyScalar(2.18 + Math.sin(i * 17) * 0.36);
    vertices.push(v);
    for (let j = 0; j < i; j++)
      if (v.distanceToSquared(vertices[j]) < (n === 72 ? 2.15 : 1.2))
        edges.push(vertices[j], v);
  }
  const dots = new T.Points(
    new T.BufferGeometry().setFromPoints(vertices),
    new T.PointsMaterial({
      size: 0.083,
      color: light ? 0x6e2390 : 0x87ecff,
      transparent: true,
      depthWrite: false,
    }),
  );
  const mesh = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(edges),
    new T.LineBasicMaterial({
      color: light ? 0x7139b5 : 0xc084fc,
      transparent: true,
      depthWrite: false,
    }),
  );
  network.add(dots, mesh);
  scene.add(network);
  let x = 0,
    y = 0,
    id = 0,
    visible = false,
    last = 0,
    slow = 0;
  function resize() {
    const size = host.clientWidth;
    if (!size) return;
    const ratio = Math.min(
      devicePixelRatio,
      quality === "Ultra" ? 2 : quality === "Eco" ? 0.85 : 1.4,
    );
    if (
      canvas.width !== Math.floor(size * ratio) ||
      renderer.getPixelRatio() !== ratio
    )
      renderer.setDrawingBufferSize(size, size, ratio);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  function pointer(e: PointerEvent) {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  }
  let start: number | undefined;
  function draw(t: number) {
    if (!visible || document.hidden) return;
    id = requestAnimationFrame(draw);
    if (t - last < (quality === "Eco" ? 32 : 15)) return;
    if (t - last > 46 && ++slow === 25) {
      quality = "Eco";
      resize();
    }
    last = t;
    const s = Math.min(scrollY / innerHeight, 1);
    core.rotation.x += (-0.87 + y * 0.28 + s * 0.23 - core.rotation.x) * 0.09;
    core.rotation.z += (-0.61 + x * 0.32 - core.rotation.z) * 0.09;
    core.position.y = 0.06 * Math.sin(t * 0.0016);
    key.intensity = 6 + 1.3 * Math.sin(t * 0.002);
    start ??= t;
    const phase = intro() ? Math.max(0, 1 - (t - start) / 1450) : 0;
    if (!phase && intro()) done();
    const blend = T.MathUtils.smoothstep(s, 0.035, 0.52);
    network.rotation.set(0.26 + s * 1.4, t * 0.00012 + s * 2.25, -0.24);
    network.scale.setScalar(1.12 - 0.22 * blend);
    mesh.material.opacity = 0.16 + blend * 0.55;
    dots.material.opacity = 0.42 + 0.58 * blend;
    core.scale.setScalar(1 - 0.88 * blend);
    camera.zoom = 1 + phase * phase * 0.25 + Math.sin(blend * Math.PI) * 0.72;
    camera.updateProjectionMatrix();
    layers.forEach((g, i) => {
      const k = Math.pow(Math.min(1, phase * (1 + i * 0.13)), 3);
      g.position.z = (i - 2) * (0.31 + s * 0.69 + k * 1.2);
      g.rotation.z = k * (i % 2 ? -0.65 : 0.65);
      g.position.x = k * (i % 2 ? -2 : 2);
    });
    for (let i = 0; i < paths.length; i++) {
      const pos = ((t * 0.00036 + i * 0.37) % 1) * 3,
        seg = Math.floor(pos),
        j = paths[i] + seg * 6;
      for (let d = 0; d < 3; d++)
        pulsePosition.array[i * 3 + d] = T.MathUtils.lerp(
          circuits[j + d],
          circuits[j + d + 3],
          pos - seg,
        );
    }
    pulsePosition.needsUpdate = true;
    renderer.render(scene, camera);
    if (canvas.style.opacity !== "1") canvas.style.opacity = "1";
  }
  core.rotation.set(-0.87, 0, -0.61);
  function restart() {
    cancelAnimationFrame(id);
    if (visible && !document.hidden) id = requestAnimationFrame(draw);
  }
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    restart();
  });
  io.observe(host);
  window.addEventListener("pointermove", pointer);
  document.addEventListener("visibilitychange", restart);
  canvas.addEventListener("webglcontextlost", () => {
    visible = false;
    canvas.style.opacity = "0";
    restart();
  });
  host.append(canvas);
  return () => {
    visible = false;
    restart();
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", restart);
    scene.traverse((o) => {
      if (
        o instanceof T.Mesh ||
        o instanceof T.LineSegments ||
        o instanceof T.Points
      ) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    tex.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
