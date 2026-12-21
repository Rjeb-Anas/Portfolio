import {
  BufferGeometry,
  BufferAttribute,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
  CatmullRomCurve3,
} from "three";

// A closed centreline for each sculpture. Sample by arc length to keep the
// distance between the ridges uniform, even in the tightest bends.
function shape(id) {
  const points = [];
  const { sin, cos, PI } = Math;
  for (let i = 0; i < 180; i++) {
    const t = (i * 2 * PI) / 180;
    if (id === 0)
      points.push(new Vector3(sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.27 * sin(3 * t)));
    if (id === 1) points.push(new Vector3(2.45 * cos(t), 1.9 * sin(2 * t), 1.4 * sin(t)));
    if (id === 2)
      points.push(
        new Vector3(
          (2.2 + 0.52 * cos(4 * t)) * cos(t),
          (2.2 + 0.52 * cos(4 * t)) * sin(t),
          1.12 * sin(4 * t + 0.6),
        ),
      );
  }
  const path = new CatmullRomCurve3(points, true);
  path.arcLengthDivisions = 1500;
  const ribs = [254, 184, 212][id];
  const radius = [0.74, 0.86, 0.76][id];
  const n = ribs * 8,
    m = 56;
  const { normals, binormals, tangents } = path.computeFrenetFrames(n, true);
  const centers = path.getSpacedPoints(n);
  const count = (n + 1) * m;
  const positions = new Float32Array(count * 3),
    directions = new Float32Array(count * 3);
  const grooves = new Float32Array(count),
    occlusion = new Float32Array(count);
  const faces = new Uint32Array(n * m * 6);
  const normal = new Vector3(),
    vertex = new Vector3(),
    delta = new Vector3();
  // Estimate diffuse occlusion from the rest of the tube. Interpolate the
  // result along a rib, avoiding expensive shadow maps on mobile devices.
  const ambient = new Float32Array(m);
  for (let i = 0; i <= n; i++) {
    const phase = ((i % 8) / 8) * 2 * PI;
    for (let j = 0; j < m; j++) {
      const v = (j / m) * 2 * PI;
      normal.copy(normals[i]).multiplyScalar(cos(v)).addScaledVector(binormals[i], sin(v));
      vertex.copy(centers[i]).addScaledVector(normal, radius);
      if (i % 8 === 0) {
        let sum = 0;
        for (let k = 0; k < n; k += 16) {
          delta.subVectors(centers[k], vertex);
          const d2 = delta.lengthSq();
          sum += Math.max(0, delta.dot(normal) + 0.24) / (d2 * d2 + 0.02);
        }
        ambient[j] = Math.exp(-0.42 * sum);
      }
      vertex.addScaledVector(normal, 0.03 * cos(phase));
      const a = i * m + j;
      vertex.toArray(positions, 3 * a);
      normal.addScaledVector(tangents[i], 1.35 * sin(phase)).normalize();
      normal.toArray(directions, 3 * a);
      grooves[a] = i / 8;
      occlusion[a] = ambient[j];
      if (i < n) {
        const b = i * m + ((j + 1) % m);
        faces.set([a, b, a + m, b, b + m, a + m], 6 * a);
      }
    }
  }
  const geometry = new BufferGeometry();
  for (const [key, data, size] of [
    ["position", positions, 3],
    ["normal", directions, 3],
    ["rib", grooves, 1],
    ["ao", occlusion, 1],
  ]) {
    geometry.setAttribute(key, new BufferAttribute(data, size));
  }
  geometry.setIndex(new BufferAttribute(faces, 1));
  return geometry;
}

const vertexShader = `
  attribute float ao, rib;
  varying float visibility, stripe;
  varying vec3 N;
  void main() {
    visibility=ao;
    stripe=rib;
    N=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;
const fragmentShader = `
  varying vec3 N;
  varying float stripe, visibility;
  void main(){
    vec3 n=normalize(N);
    vec3 light=normalize(vec3(-.45,.8,.55));
    float diff=dot(n,light)*.5+.5;
    float shine=pow(max(0.,dot(n,normalize(vec3(-.36,.6,1.)))),15.);
    float edge=pow(1.-max(n.z,0.),3.);
    float back=pow(max(0.,dot(n,normalize(vec3(.9,.3,.2)))),4.);
    float groove=.5+.5*cos(6.283185*stripe);
    groove=mix(groove,.5,smoothstep(.2,.85,fwidth(stripe)));
    vec3 base=mix(vec3(.004,.014,.18),vec3(.095,.29,1.),smoothstep(.08,.9,diff));
    base+=vec3(.34,.46,.6)*shine+vec3(.14,.25,.53)*back;
    base+=vec3(.19,.33,.51)*edge;
    base*=.57+.43*groove;
    base*=.22+.95*visibility;
    gl_FragColor=vec4(base,1.);
  }
`;

export function mount(canvas, first, fail) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4.3, 4.3, 4.3, -4.3, 0.1, 30);
  camera.position.z = 12;
  const material = new ShaderMaterial({ vertexShader, fragmentShader });
  const mesh = new Mesh(shape(first), material);
  scene.add(mesh);
  const start = [
    [0.23, -0.38, -0.34],
    [0.45, 0.24, 0.65],
    [0.35, 0.28, 0.16],
  ];
  let current = first,
    next = first,
    running = false,
    visible = false,
    frame,
    last = 0,
    elapsed = 0;
  let dragging = false,
    px,
    py,
    dx = 0,
    dy = 0,
    flip = 0;
  const paint = () => {
    const [x, y, z] = start[current];
    mesh.rotation.set(
      x + dx + 0.22 * Math.sin(elapsed * 0.36),
      y + dy + 0.38 * Math.sin(elapsed * 0.29),
      z + elapsed * 0.066 + Math.sin(flip * Math.PI) * 0.7,
    );
    mesh.scale.setScalar((current === 1 ? 1.08 : 1) * (1 - 0.93 * Math.sin(flip * Math.PI)));
    renderer.render(scene, camera);
  };
  const step = (time) => {
    frame = null;
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    if (running && !dragging) elapsed += dt;
    if (next !== current || flip > 0) {
      flip = Math.min(1, flip + dt * 1.45);
      if (flip >= 0.5 && current !== next) change();
      if (flip === 1) flip = 0;
    }
    paint();
    update();
  };
  function update() {
    if (visible && !document.hidden && (running || next !== current || flip > 0)) {
      if (!frame) frame = requestAnimationFrame(step);
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }
  function change() {
    mesh.geometry.dispose();
    current = next;
    mesh.geometry = shape(current);
    elapsed = dx = dy = 0;
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(1450, Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)));
    if (size > 0) {
      renderer.setSize(size, size, false);
      paint();
    }
  });
  resize.observe(canvas);
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    update();
  });
  io.observe(canvas);
  const controller = new AbortController();
  const on = (target, event, fn) => target.addEventListener(event, fn, { signal: controller.signal });
  on(document, "visibilitychange", update);
  on(canvas, "webglcontextlost", fail);
  on(canvas, "pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    px = e.clientX;
    py = e.clientY;
  });
  on(canvas, "pointermove", (e) => {
    if (!dragging) return;
    dy += (e.clientX - px) * 0.012;
    dx += (e.clientY - py) * 0.012;
    px = e.clientX;
    py = e.clientY;
    paint();
  });
  on(canvas, "lostpointercapture", () => {
    dragging = false;
  });
  paint();
  return {
    set(index, play, motion) {
      running = play;
      next = index;
      if (!motion && next !== current) {
        flip = 0;
        change();
        paint();
      }
      update();
    },
    destroy() {
      controller.abort();
      io.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
