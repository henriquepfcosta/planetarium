// Planetarium · Realidade aumentada (carregado só quando a pessoa usa a RA)
// - buildScene(D): monta em three.js o modelo do momento (Disco com o domo, ou Sistema Solar), em metros, para uma mesa.
// - usdzURL(D): exporta essa cena em USDZ para o visualizador de RA do iPhone (AR Quick Look).
// Usa three.js r165 (compatível com o Safari do iOS 15 em diante).
// - startXR(D, ui): RA completa com WebXR (Android/Chrome): mira na superfície, toque para colocar, gire e aumente.
import * as THREE from "../lib/three/three.module.js";
import { USDZExporter } from "../lib/three/USDZExporter.js";

const D2R = Math.PI / 180;
const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.85, metalness: 0 }, o));
const glow = (c, k = 1) => std({ color: c, emissive: c, emissiveIntensity: k, roughness: 1 });

function canvasTex(img, size = 1024) {
  if (!img) return null;
  let c = img;
  if (!(img instanceof HTMLCanvasElement)) {
    c = document.createElement("canvas");
    c.width = c.height = size;
    c.getContext("2d").drawImage(img, 0, 0, size, size);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------- Disco com o domo ----------
// O mesmo enquadramento do Disco 3D do app: mapa com dia e noite, anel das horas, cidades, estrelas e constelações no domo.
function flipped(geo) {
  // cópia com as faces invertidas, para o domo aparecer também por dentro (o USDZ não tem material de duas faces)
  const g = geo.clone(), ix = g.index.array;
  for (let k = 0; k < ix.length; k += 3) { const t = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = t; }
  const n = g.attributes.normal.array;
  for (let k = 0; k < n.length; k++) n[k] = -n[k];
  return g;
}
function buildDisc(D) {
  const R = 0.25, RO = R * (D.RO || 1.085), top = 0.012, g = new THREE.Group();
  g.name = "Disco";
  const base = new THREE.Mesh(new THREE.CylinderGeometry(RO, RO * 0.985, top, 128, 1), std({ color: 0x0e2836 }));
  base.position.y = top / 2;
  g.add(base);
  const map = canvasTex(D.tex);
  const face = new THREE.Mesh(new THREE.CircleGeometry(RO, 160), map ? std({ map, roughness: 1 }) : std({ color: 0x1b5a86 }));
  face.rotation.x = -Math.PI / 2;
  face.position.y = top + 0.0004;
  g.add(face);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(RO * 1.003, RO * 1.003, 0.02, 160, 1, true), std({ color: 0xeef3f6, roughness: 0.6 }));
  wall.position.y = top + 0.006;
  g.add(wall);
  // domo (meia esfera achatada na altura do modelo) com as estrelas e as constelações pintadas
  const dtex = canvasTex(D.dome);
  const dgeo = new THREE.SphereGeometry(R * 1.004, 96, 32, 0, Math.PI * 2, 0, Math.PI / 2);
  const dmat = dtex
    ? std({ map: dtex, emissive: 0xffffff, emissiveMap: dtex, emissiveIntensity: 1, transparent: true, roughness: 0.3, depthWrite: false })
    : std({ color: 0x9fd0ff, transparent: true, opacity: 0.12, roughness: 0.2, depthWrite: false });
  for (const geo of [dgeo, flipped(dgeo)]) {
    const dome = new THREE.Mesh(geo, dmat);
    dome.scale.y = D.HD || 0.78;
    dome.position.y = top;
    g.add(dome);
  }
  const P = (u, v, h) => new THREE.Vector3(u * R, top + h * R, v * R);
  // Sol e Lua sobre o ponto do disco abaixo deles, na mesma altura do app
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.012, 24, 16), glow(0xffd98a, 1.6));
  sun.position.copy(P(D.sun[0], D.sun[1], D.sun[2]));
  sun.name = "Sol";
  g.add(sun);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.02, 24, 16), std({ color: 0xffe2a0, emissive: 0xffd98a, emissiveIntensity: 0.6, transparent: true, opacity: 0.25 }));
  halo.position.copy(sun.position);
  g.add(halo);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.009, 24, 16), glow(0xdcd8ce, 0.35 + 0.5 * (D.ph || 0.5)));
  moon.position.copy(P(D.moon[0], D.moon[1], D.moon[2]));
  moon.name = "Lua";
  g.add(moon);
  return g;
}

// ---------- Sistema solar ----------
const PL = {
  mer: [0x9a948c, 0.006], ven: [0xe8d6a8, 0.009], ter: [0x3a6fb0, 0.011], mar: [0xc46a43, 0.008],
  jup: [0xd8b48a, 0.024], sat: [0xe3cf9c, 0.02], ura: [0x9fd8e0, 0.014], nep: [0x5a7fe0, 0.014],
};
const ecl2three = (v) => new THREE.Vector3(v[0], v[2], -v[1]);
const rD = (r) => 0.07 + 0.052 * Math.sqrt(r);

function buildSolar(D) {
  const g = new THREE.Group(), y0 = 0.1;
  g.name = "Sistema solar";
  const sys = new THREE.Group();
  sys.position.y = y0;
  g.add(sys);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.042, 48, 32), glow(0xffcf6a, 1.8));
  sun.name = "Sol";
  sys.add(sun);
  sys.add(new THREE.PointLight(0xfff2d0, 3, 0, 0)); // luz do Sol (na RA do Android; o USDZ usa a luz do ambiente)
  const orbMat = glow(0x6cc4b4, 0.5);
  for (const id in PL) {
    const P = D.P[id], r = Math.hypot(P[0], P[1], P[2]), k = rD(r) / r;
    const orb = new THREE.Mesh(new THREE.TorusGeometry(rD(r), 0.0006, 4, 160), orbMat);
    orb.rotation.x = Math.PI / 2;
    sys.add(orb);
    const [col, rad] = PL[id];
    let mat = std({ color: col });
    if (id === "ter" && D.earth) mat = std({ map: canvasTex(D.earth) });
    const p = new THREE.Mesh(new THREE.SphereGeometry(rad, 40, 24), mat);
    p.name = id;
    const pos = ecl2three([P[0] * k, P[1] * k, P[2] * k]);
    if (id === "ter") {
      // eixo inclinado e rotação do dia (meridiano de Greenwich no lugar certo)
      p.quaternion.copy(earthQuat(D));
      const md = D.moon, lo = md.elon * D2R, la = md.elat * D2R;
      const mv = ecl2three([Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]).multiplyScalar(0.024);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 20, 14), std({ color: 0xd4d0c6 }));
      moon.name = "Lua";
      moon.position.copy(pos).add(mv);
      sys.add(moon);
    }
    if (id === "sat") {
      // anéis (uma face para cima e outra para baixo: o USDZ não tem material de duas faces)
      const rm = std({ color: 0xd9c79c, transparent: true, opacity: 0.8 });
      for (const k of [1, -1]) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.026, 0.042, 72), rm);
        ring.rotation.x = -k * Math.PI / 2 + 0.47;
        ring.position.copy(pos);
        sys.add(ring);
      }
    }
    p.position.copy(pos);
    sys.add(p);
  }
  return g;
}

// ---------- Terra e Lua de perto (centro na Terra ou na Lua) ----------
function earthQuat(D) {
  const e = D.eps, G = D.gmst * D2R;
  const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, -Math.sin(e), -Math.cos(e)), Z = new THREE.Vector3(0, Math.cos(e), -Math.sin(e));
  const ex = X.clone().multiplyScalar(Math.cos(G)).add(Y.clone().multiplyScalar(Math.sin(G)));
  const g90 = X.clone().multiplyScalar(-Math.sin(G)).add(Y.clone().multiplyScalar(Math.cos(G)));
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, Z, g90.negate()));
}
function buildEarthMoon(D) {
  const g = new THREE.Group(), sys = new THREE.Group(), y0 = 0.13, RE = 0.08;
  g.name = "Terra e Lua";
  sys.position.y = y0;
  g.add(sys);
  const map = canvasTex(D.earth);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(RE, 96, 64), map ? std({ map, roughness: 1 }) : std({ color: 0x3a6fb0 }));
  earth.name = "Terra";
  earth.quaternion.copy(earthQuat(D));
  sys.add(earth);
  // eixo da Terra e o seu local
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, RE * 2.6, 8), glow(0xffd98a, 0.8));
  axis.quaternion.copy(earth.quaternion);
  sys.add(axis);
  if (D.obs) {
    const la = D.obs.lat * D2R, lo = D.obs.lon * D2R;
    const local = new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo));
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 12, 8), glow(0xff5a4a, 1));
    pin.position.copy(local.multiplyScalar(RE * 1.01).applyQuaternion(earth.quaternion));
    sys.add(pin);
  }
  // Lua (distância encurtada, tamanho na proporção da Terra)
  const md = D.moon, lo = md.elon * D2R, la = md.elat * D2R;
  const mdir = ecl2three([Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(RE * 0.273, 48, 32), std({ color: 0xcfcbc1, emissive: 0x2a2926 }));
  moon.name = "Lua";
  moon.position.copy(mdir.clone().multiplyScalar(0.3));
  sys.add(moon);
  const orb = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.0006, 4, 160), glow(0x9fb8d0, 0.4));
  orb.rotation.x = Math.PI / 2;
  sys.add(orb);
  // Sol na direção certa (longe, menor)
  const E = D.P.ter, sdir = ecl2three([-E[0], -E[1], -E[2]]).normalize();
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.05, 48, 32), glow(0xffcf6a, 1.8));
  sun.name = "Sol";
  sun.position.copy(sdir.clone().multiplyScalar(0.75));
  sys.add(sun);
  const sl = new THREE.PointLight(0xfff2d0, 3, 0, 0);
  sl.position.copy(sun.position);
  sys.add(sl);
  if (D.focus === "moon") sys.position.set(-moon.position.x, y0 - moon.position.y + 0.04, -moon.position.z);
  return g;
}

export function buildScene(D) {
  if (D.model !== "globe") return buildDisc(D);
  return D.focus === "ter" || D.focus === "moon" ? buildEarthMoon(D) : buildSolar(D);
}

export async function usdzBytes(D) {
  const scene = new THREE.Scene();
  scene.add(buildScene(D));
  scene.updateMatrixWorld(true);
  const opt = {
    quickLookCompatible: true,
    includeAnchoringProperties: true,
    ar: { anchoring: { type: "plane" }, planeAnchoring: { alignment: "horizontal" } },
    maxTextureSize: 2048,
  };
  try {
    return await new USDZExporter().parseAsync(scene, opt);
  } catch (e) {
    // se o navegador recusar ler alguma imagem, exporta o modelo mesmo assim, só com as cores (sem as fotos)
    if (!e || e.name !== "SecurityError") throw e;
    console.warn("RA: imagens recusadas pelo navegador, exportando sem texturas", e);
    scene.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) { if (m.map) { m.map = null; m.color.set(m.name === "lua" ? 0x9a9a9a : 0x3a6fb0); m.needsUpdate = true; } } });
    return new USDZExporter().parseAsync(scene, opt);
  }
}

export async function usdzURL(D) {
  const b = await usdzBytes(D);
  return URL.createObjectURL(new Blob([b], { type: "model/vnd.usdz+zip" }));
}

// ---------- WebXR (Android/Chrome) ----------
export async function startXR(D, ui, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight);
  renderer.xr.enabled = true;
  renderer.domElement.style.cssText = "position:fixed;inset:0;z-index:2147483400";
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334455, 1.6));
  const dl = new THREE.DirectionalLight(0xffffff, 1.4);
  dl.position.set(0.4, 1, 0.3);
  scene.add(dl);
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.01, 40);
  const model = buildScene(D);
  model.visible = false;
  scene.add(model);
  const reticle = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.065, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd98a }));
  reticle.matrixAutoUpdate = false;
  reticle.visible = false;
  scene.add(reticle);

  const msg = (t) => { const m = ui.querySelector("#raXRmsg"); if (m) m.textContent = t; };
  let session;
  try {
    session = await navigator.xr.requestSession("immersive-ar", {
      requiredFeatures: ["hit-test"],
      optionalFeatures: ["dom-overlay"],
      domOverlay: { root: ui },
    });
  } catch (e) {
    renderer.dispose();
    renderer.domElement.remove();
    throw e;
  }
  ui.hidden = false;
  msg("Aponte para a mesa ou o chão e toque para colocar o modelo");
  ui.addEventListener("beforexrselect", (e) => e.preventDefault());
  renderer.xr.setReferenceSpaceType("local");
  await renderer.xr.setSession(session);
  const viewer = await session.requestReferenceSpace("viewer");
  const hts = await session.requestHitTestSource({ space: viewer });

  const ctl = renderer.xr.getController(0);
  ctl.addEventListener("select", () => {
    if (!reticle.visible) return;
    model.position.setFromMatrixPosition(reticle.matrix);
    model.visible = true;
    msg("Ande em volta e chegue perto. Toque de novo para mudar de lugar.");
  });
  scene.add(ctl);
  const btn = (id, f) => { const b = ui.querySelector(id); if (b) b.onclick = f; };
  btn("#raXp", () => model.scale.multiplyScalar(1.25));
  btn("#raXm", () => model.scale.multiplyScalar(0.8));
  btn("#raXr", () => { model.rotation.y += Math.PI / 8; });
  btn("#raXoff", () => session.end());

  renderer.setAnimationLoop((t, frame) => {
    if (frame) {
      const ref = renderer.xr.getReferenceSpace();
      const hits = frame.getHitTestResults(hts);
      if (hits.length) {
        const pose = hits[0].getPose(ref);
        reticle.visible = true;
        reticle.matrix.fromArray(pose.transform.matrix);
      } else reticle.visible = false;
    }
    renderer.render(scene, camera);
  });
  session.addEventListener("end", () => {
    renderer.setAnimationLoop(null);
    try { hts.cancel(); } catch (e) {}
    renderer.dispose();
    renderer.domElement.remove();
    ui.hidden = true;
    opt.onEnd && opt.onEnd();
  });
}
