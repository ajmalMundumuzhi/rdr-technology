import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Mesh,
  MeshPhysicalMaterial,
  Shape,
  ExtrudeGeometry,
  DirectionalLight,
  AmbientLight,
} from "three";

function geometry() {
  const s = new Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const point = (r, w) => [
      r * Math.cos(a) - w * Math.sin(a),
      r * Math.sin(a) + w * Math.cos(a),
    ];
    if (i === 0) s.moveTo(...point(0.31, -0.18));
    else s.lineTo(...point(0.31, -0.18));
    s.lineTo(...point(0.88, -0.18));
    s.quadraticCurveTo(...point(1, -0.18), ...point(1, 0));
    s.quadraticCurveTo(...point(1, 0.18), ...point(0.88, 0.18));
    s.lineTo(...point(0.31, 0.18));
  }
  s.closePath();
  return new ExtrudeGeometry(s, {
    depth: 0.27,
    bevelSize: 0.06,
    bevelThickness: 0.075,
    bevelSegments: 8,
  }).center();
}
export function mount(root) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shape = geometry();
  const material = new MeshPhysicalMaterial({
    color: 0x4b080b,
    emissive: 0x390004,
    roughness: 0.21,
    clearcoat: 1,
    clearcoatRoughness: 0.17,
  });
  const views = [];
  for (const slot of root.querySelectorAll(".star")) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
    });
    if (!context) continue;
    const renderer = new WebGLRenderer({
      canvas,
      context,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(620, 620, false);
    const scene = new Scene(),
      camera = new PerspectiveCamera(42, 1, 0.1, 10);
    camera.position.z = 3.1;
    const mesh = new Mesh(shape, material);
    scene.add(mesh, new AmbientLight(0x661111, 1));
    for (const [x, y, z, color, power] of [
      [-3, 5, 4, 0xffffff, 2],
      [4, 1, 1, 0xff5555, 3],
      [0, -3, 1, 0xff0011, 4],
    ]) {
      const light = new DirectionalLight(color, power);
      light.position.set(x, y, z);
      scene.add(light);
    }
    slot.append(canvas);
    slot.classList.add("ready");
    views.push({ renderer, scene, camera, mesh, slot });
  }
  let x = 0,
    y = 0,
    u = 0,
    v = 0,
    frame;
  function move(e) {
    const box = root.getBoundingClientRect();
    x = (e.clientX - box.left) / box.width - 0.5;
    y = (e.clientY - box.top) / box.height - 0.5;
  }
  function reset() {
    x = y = 0;
  }
  function draw(t) {
    u += (x - u) * 0.09;
    v += (y - v) * 0.09;
    views.forEach(({ renderer, scene, camera, mesh, slot }, i) => {
      const sign = i ? 1 : -1;
      mesh.rotation.set(
        sign * (0.29 + v),
        sign * (0.32 + u),
        sign * (0.32 + t * 0.00013),
      );
      slot.style.transform =
        "translate(" + -sign * u * 58 + "%," + -sign * v * 45 + "%)";
      renderer.render(scene, camera);
    });
    if (!reduced && views.length) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) draw(reduced ? 0 : performance.now());
  });
  observer.observe(root);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", reset);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", reset);
    shape.dispose();
    material.dispose();
    views.forEach(({ renderer, slot }) => {
      renderer.domElement.remove();
      renderer.dispose();
      slot.classList.remove("ready");
    });
  };
}
