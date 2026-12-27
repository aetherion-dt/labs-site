import * as T from "./three.module.min.js";
const PI = Math.PI;
function texture(w, h, paint) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function floorTile() {
  return texture(512, 512, (c, w, h) => {
    c.fillStyle = "#53616a";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 15000; i++) {
      c.fillStyle = i % 2 ? "#ffffff09" : "#07192215";
      c.fillRect((i * 311) % w, Math.floor(i * i * 13.23) % h, 2, 2);
    }
    const g = c.createRadialGradient(256, 256, 1, 256, 256, 326);
    g.addColorStop(0, "#e2f1ff30");
    g.addColorStop(1, "#0d172527");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#26394a66";
    c.lineWidth = 3;
    c.strokeRect(0, 0, w, h);
    c.fillStyle = "#ffffff66";
    c.fillRect(244, 255, 24, 2);
    c.fillRect(255, 244, 2, 24);
  });
}
function board(text, accent, bg) {
  return texture(512, 160, (c) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, 512, 160);
    c.lineWidth = 4;
    c.strokeStyle = accent;
    c.strokeRect(7, 7, 498, 146);
    c.fillStyle = accent;
    c.font = "bold 84px sans-serif";
    c.textAlign = "center";
    c.fillText(text, 256, 111);
  });
}
export function viewer(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "low-power",
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const camera = new T.PerspectiveCamera(68, 1, 0.04, 220);
  const scene = new T.Scene();
  scene.background = new T.Color(0x243846);
  scene.fog = new T.FogExp2(0x445766, 0.032);
  scene.add(new T.HemisphereLight(0xe5f3ff, 0xabb6cb, 1.8));
  const sun = new T.DirectionalLight(0xfff8ec, 1.8);
  sun.position.set(4, 9, 2);
  scene.add(sun);
  const world = new T.Group(),
    labels = new T.Group();
  scene.add(world, labels);
  const cube = new T.BoxGeometry(),
    plane = new T.PlaneGeometry();
  const materials = new Map();
  function mat(color, lit = true) {
    let key = color + ":" + lit;
    if (!materials.has(key))
      materials.set(
        key,
        lit
          ? new T.MeshLambertMaterial({ color })
          : new T.MeshBasicMaterial({ color }),
      );
    return materials.get(key);
  }
  const atlases = new Map();
  function poster(key, text, accent, bg) {
    if (!atlases.has(key))
      atlases.set(
        key,
        new T.MeshBasicMaterial({ map: board(text, accent, bg) }),
      );
    return atlases.get(key);
  }
  const tile = floorTile(),
    ground = new T.MeshStandardMaterial({ map: tile, roughness: 0.72 });
  const shade = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: texture(96, 96, (c) => {
      const g = c.createRadialGradient(48, 48, 9, 48, 48, 48);
      g.addColorStop(0, "#06131f93");
      g.addColorStop(0.55, "#06131f37");
      g.addColorStop(1, "#06131f00");
      c.fillStyle = g;
      c.fillRect(0, 0, 96, 96);
    }),
  });
  const temp = new T.Object3D();
  let model,
    groups,
    boards = [];
  function box(x, y, z, w, h, d, material, angle = 0) {
    temp.position.set(x, y, z);
    temp.rotation.set(0, angle, 0);
    temp.scale.set(w, h, d);
    temp.updateMatrix();
    if (!groups.has(material)) groups.set(material, []);
    groups.get(material).push(temp.matrix.clone());
  }
  function build(m, zone) {
    model = m;
    world.children.forEach((mesh) => mesh.dispose?.());
    world.clear();
    groups = new Map();
    const {
      size: [w, h],
      walls,
      pillars,
    } = m.plan;
    tile.wrapS = tile.wrapT = T.RepeatWrapping;
    tile.repeat.set(w / 4, h / 4);
    tile.needsUpdate = true;
    box(w / 2, -0.05, h / 2, w, 0.1, h, ground);
    box(w / 2, 3.85, h / 2, w, 0.1, h, mat("#364557"));
    const wrap = [
      [0, 0],
      [w, 0],
      [w, h],
      [0, h],
    ];
    for (const [[x, z], [u, v]] of [
      ...walls,
      ...wrap.map((p, i) => [p, wrap[(i + 1) % 4]]),
    ]) {
      const l = Math.hypot(u - x, v - z),
        r = -Math.atan2(v - z, u - x);
      for (const [y, ht, d, color] of [
        [1.9, 3.8, 0.15, "#b4c3c9"],
        [0.49, 0.98, 0.16, "#2b5367"],
        [1.04, 0.09, 0.17, "#43c9bd"],
        [0.09, 0.18, 0.18, "#182733"],
        [3.58, 0.44, 0.17, "#667785"],
      ])
        box((x + u) / 2, y, (z + v) / 2, l + 0.06, ht, d, mat(color), r);
    }
    for (const [x, z, d] of pillars) {
      box(x, 1.9, z, d, 3.8, d, mat("#c9d5d8"));
      const patch = new T.Mesh(plane, shade);
      patch.rotation.x = -PI / 2;
      patch.scale.setScalar(d * 4);
      patch.position.set(x, 0.003, z);
      world.add(patch);
      for (const [y, ht, col] of [
        [0.55, 1.1, "#143345"],
        [1.24, 0.3, "#ffae46"],
        [1.47, 0.08, "#ffae46"],
        [0.09, 0.18, "#14232d"],
      ])
        box(x, y, z, d + 0.025, ht, d + 0.025, mat(col));
      for (let i = 0; zone && i < 4; i++) {
        let t = (i * PI) / 2;
        const mesh = new T.Mesh(
          plane,
          poster("zone", zone, "#f2ffff", "#175868"),
        );
        mesh.scale.set(d * 0.94, d * 0.45, 1);
        mesh.rotation.y = t;
        mesh.position.set(
          x + Math.sin(t) * (d / 2 + 0.01),
          1.97,
          z + Math.cos(t) * (d / 2 + 0.01),
        );
        world.add(mesh);
      }
    }
    for (let x = 2; x < w; x += 5) {
      box(
        x,
        0.008,
        Math.min(h / 2, 1.9),
        0.07,
        0.008,
        Math.min(3.8, h),
        mat("#d2d4c6"),
      );
      box(
        x,
        0.008,
        h - Math.min(h / 2, 1.9),
        0.07,
        0.008,
        Math.min(3.8, h),
        mat("#d2d4c6"),
      );
    }
    const spacing = Math.max(4, Math.ceil(Math.sqrt((w * h) / 400)));
    for (let x = spacing / 2; x < w; x += spacing) {
      box(x - 0.63, 3.44, h / 2, 0.09, 0.09, h, mat("#b15a43"));
      box(x - 0.85, 3.48, h / 2, 0.07, 0.07, h, mat("#7894a3"));
      for (let z = spacing / 2; z < h; z += spacing) {
        box(x, 3.34, z, 0.4, 0.13, 2.2, mat("#14242b"));
        box(x, 3.26, z, 0.32, 0.05, 2.1, mat("#efffff", false));
        box(x, 0.006, z, 0.07, 0.008, 0.42, mat("#dbe1d9"));
      }
    }
    for (let z = 2; z < h; z += spacing)
      box(w / 2, 3.62, z, w, 0.35, 0.36, mat("#627586"));
    for (const [material, matrices] of groups) {
      const mesh = new T.InstancedMesh(cube, material, matrices.length);
      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      world.add(mesh);
    }
  }
  function signs(ids) {
    labels.clear();
    boards = [];
    for (const i of [...ids, model.goal]) {
      const [x, z] = model.points[i],
        finish = i === model.goal;
      const panel = new T.Mesh(
        plane,
        poster("exit", "EXIT", "#ffffff", "#007966"),
      );
      panel.scale.set(Math.min(1.75, model.plan.step * 0.88), 0.56, 1);
      panel.position.set(x, 2.56, z);
      labels.add(panel);
      const rod = new T.Mesh(cube, mat("#162731"));
      rod.position.set(x, 3.16, z);
      rod.scale.set(0.045, 0.72, 0.045);
      labels.add(rod);
      const halo = new T.Mesh(cube, mat(finish ? "#74ffbf" : "#fff5b5", false));
      halo.position.set(x, 0.012, z);
      halo.scale.set(0.62, 0.012, 0.62);
      labels.add(halo);
      boards.push({ panel, i, finish });
    }
  }
  function draw([x, z], yaw) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camera.position.set(x, 1.58, z);
    camera.rotation.order = "YXZ";
    camera.rotation.y = -yaw;
    camera.rotation.x = 0.035;
    for (const { panel, i, finish } of boards) {
      panel.rotation.y = -yaw;
      if (finish) continue;
      const [a, b] = model.points[i],
        [c, d] = model.points[model.next[i]];
      const dir =
        ((Math.round((Math.atan2(c - a, b - d) - yaw) / (PI / 2)) % 4) + 4) % 4;
      panel.material = poster(
        dir,
        "EXIT  " + ["↑", "→", "↓", "←"][dir],
        "#ebfff9",
        "#006249",
      );
    }
    renderer.render(scene, camera);
  }
  async function exportModel(tour) {
    const { GLTFExporter } = await import("./GLTFExporter.js");
    const doc = new T.Scene(),
      matrix = new T.Matrix4();
    doc.name = "Wayfinding";
    doc.userData = {
      units: "m",
      simulation: true,
      tour: tour.map(([x, z]) => [x, 1.58, z]),
    };
    // Expand instances so consumers need no GPU-instancing extension.
    for (const obj of world.children) {
      if (!obj.isInstancedMesh) {
        if (obj.material !== shade) doc.add(obj.clone());
        continue;
      }
      for (let i = 0; i < obj.count; i++) {
        const mesh = new T.Mesh(obj.geometry, obj.material);
        obj.getMatrixAt(i, matrix);
        mesh.applyMatrix4(matrix);
        doc.add(mesh);
      }
    }
    for (const { i, finish, panel } of boards) {
      const fixed = panel.clone();
      fixed.rotation.y = 0;
      const [x, z] = model.points[i];
      fixed.name = finish ? "Destination" : "Wayfinding";
      const target = finish ? [x, z] : model.points[model.next[i]];
      const dir =
        (Math.round(Math.atan2(target[0] - x, z - target[1]) / (PI / 2)) + 4) %
        4;
      if (!finish)
        fixed.material = poster(
          dir,
          "EXIT  " + ["↑", "→", "↓", "←"][dir],
          "#ebfff9",
          "#006249",
        );
      fixed.userData = { positionXZ: [x, z], targetXZ: target };
      doc.add(fixed);
      const rod = new T.Mesh(cube, mat("#162731"));
      rod.position.set(x, 3.16, z);
      rod.scale.set(0.045, 0.72, 0.045);
      doc.add(rod);
    }
    return new GLTFExporter().parseAsync(doc, { binary: true });
  }
  return { build, signs, draw, exportModel };
}
