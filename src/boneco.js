import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const pill = (w, h) => {
  const r = Math.min(w, h) / 2, x = w / 2, y = h / 2, s = new THREE.Shape();
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
};

const sobrancelha = () => {
  const s = new THREE.Shape(), R = 0.62, r = 0.1, a = 0.92;
  const a0 = Math.PI / 2 - a / 1.25, a1 = Math.PI / 2 + a / 1.25;
  s.absarc(0, 0, R + r, a0, a1, false);
  s.absarc(Math.cos(a1) * R, Math.sin(a1) * R, r, a1, a1 + Math.PI, false);
  s.absarc(0, 0, R - r, a1, a0, true);
  s.absarc(Math.cos(a0) * R, Math.sin(a0) * R, r, a0 + Math.PI, a0 + Math.PI * 2, false);
  return s;
};

const bigode = () => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.19);
  s.bezierCurveTo(0.12, 0.27, 0.24, 0.42, 0.46, 0.42);
  s.bezierCurveTo(0.86, 0.42, 0.98, -0.02, 1.34, 0.2);
  s.bezierCurveTo(1.33, -0.26, 1.02, -0.5, 0.66, -0.5);
  s.bezierCurveTo(0.34, -0.5, 0.12, -0.38, 0, -0.24);
  s.bezierCurveTo(-0.12, -0.38, -0.34, -0.5, -0.66, -0.5);
  s.bezierCurveTo(-1.02, -0.5, -1.33, -0.26, -1.34, 0.2);
  s.bezierCurveTo(-0.98, -0.02, -0.86, 0.42, -0.46, 0.42);
  s.bezierCurveTo(-0.24, 0.42, -0.12, 0.27, 0, 0.19);
  return s;
};

const extr = (shape, depth = 0.16, bevel = 0.045) => new THREE.ExtrudeGeometry(shape, {
  depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 5, curveSegments: 20,
});

export function criarBoneco(canvas, { leve }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, leve ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.autoClear = false;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.z = 13;

  const vermelha = new THREE.PointLight('#ff2a4d', 90, 30); vermelha.position.set(-5, -2, 4);
  const violeta = new THREE.PointLight('#7a4dff', 130, 30); violeta.position.set(5, 3.5, 2.5);
  const frente = new THREE.DirectionalLight('#ffffff', 1.5); frente.position.set(-2, 4, 8);
  scene.add(vermelha, violeta, frente);

  const branco = new THREE.MeshPhysicalMaterial({ color: '#f6f3ee', roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const preto = new THREE.MeshPhysicalMaterial({ color: '#08080a', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 });

  const grupo = new THREE.Group(); scene.add(grupo);
  const disco = new THREE.Shape(); disco.absarc(0, 0, 2.15, 0, Math.PI * 2);
  const moeda = new THREE.Mesh(new THREE.ExtrudeGeometry(disco, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.16, bevelOffset: -0.16, bevelSegments: 8, curveSegments: leve ? 48 : 80 }), branco);
  moeda.position.z = -0.58;
  grupo.add(moeda);

  // cada peça: lugar no rosto + camada na vista explodida
  const partes = {};
  const peca = (nome, geo, x, y, camada) => {
    const g = new THREE.Group(); g.position.set(x, y, 0);
    g.add(new THREE.Mesh(geo, preto)); g.userData = { x, y, camada, pop: 0, dy: 0, rz: 0 };
    grupo.add(g); partes[nome] = g; return g;
  };
  const ex = 0.82;
  const gs = extr(sobrancelha()); gs.translate(0, -0.52, 0);
  peca('sobE', gs, -ex, 1.02, 3); peca('sobD', gs, ex, 1.02, 3);
  const barra = extr(pill(0.94, 0.2)), haste = extr(pill(0.22, 0.56)); haste.translate(0, -0.26, 0);
  peca('olhoE', barra, -ex, 0.58, 2); peca('olhoD', barra, ex, 0.58, 2);
  peca('pupE', haste, -ex, 0.58, 2); peca('pupD', haste, ex, 0.58, 2);
  peca('bigode', extr(bigode(), 0.24, 0.06), 0, -0.62, 1);

  // formas soltas: as mesmas do banner dele (argolas, pílulas e bolinhas)
  const N = leve ? 16 : 34, soltas = [];
  const matS = new THREE.MeshStandardMaterial({ roughness: 0.5, color: '#fff' });
  const matV = new THREE.MeshStandardMaterial({ roughness: 0.4, color: '#f0233f' });
  const geos = [new THREE.TorusGeometry(0.2, 0.06, 12, 32), new THREE.CapsuleGeometry(0.07, 0.34, 6, 14), new THREE.SphereGeometry(0.11, 20, 16)];
  let semente = 7; const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(geos[i % 3], i % 5 === 2 ? matV : matS);
    m.userData = { x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: -7 + rnd() * 8, r: rnd() * 6, v: 0.2 + rnd() * 0.5, t: 0.5 + rnd() * 0.9 };
    scene.add(m); soltas.push(m);
  }

  const malha = new THREE.MeshBasicMaterial({ color: '#8fb4ff', wireframe: true, transparent: true, opacity: 0.38 });
  let W = 1, H = 1, meiaA = 1, meiaL = 1;
  const resize = () => {
    W = innerWidth; H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    meiaA = Math.tan((camera.fov * Math.PI) / 360) * 13; meiaL = meiaA * camera.aspect;
  };
  resize();

  const olhar = { x: 0, y: 0 }, mola = { s: 0, v: 0 };
  let piscar = 2.5, pisca = 0;
  const api = {
    partes, resize,
    cutucar() { mola.v += 9; },
    // pose: x,y em meia-tela; s escala; rx,ry giro; ex vista explodida; claro 0..1; corte 0..1 (malha à esquerda)
    desenhar(t, dt, pose, mouse) {
      const k = 1 - Math.exp(-dt * 7);
      olhar.x += (mouse.x - olhar.x) * k; olhar.y += (mouse.y - olhar.y) * k;
      mola.v += (-180 * mola.s - 9 * mola.v) * dt; mola.s += mola.v * dt;
      grupo.position.set(pose.x * meiaL, pose.y * meiaA + Math.sin(t * 1.1) * 0.07 * pose.s, 0);
      grupo.rotation.set(pose.rx - olhar.y * 0.22, pose.ry + olhar.x * 0.32, Math.sin(t * 0.7) * 0.03 + mola.s * 0.25);
      grupo.scale.set(pose.s * (1 + mola.s * 0.35), pose.s * (1 - mola.s * 0.35), pose.s);

      piscar -= dt; if (piscar < 0) { piscar = 2 + Math.random() * 3.5; pisca = 1; }
      pisca = Math.max(0, pisca - dt * 5.5);
      const fecha = 1 - Math.sin(pisca * Math.PI) * 0.82;
      for (const [n, g] of Object.entries(partes)) {
        const u = g.userData, e = pose.ex;
        g.position.z = e * u.camada * 0.95;
        g.position.y = u.y + u.dy; g.position.x = u.x; g.rotation.z = u.rz;
        const s = Math.max(0.0001, u.pop); g.scale.set(s, s, s);
        if (n[0] === 'p') { g.position.x = u.x + olhar.x * 0.3; g.scale.y = s * fecha * (1 - olhar.y * 0.18); }
        if (n[0] === 's') { g.position.y += olhar.y * 0.1 + Math.abs(mola.s) * 0.9; }
        if (n === 'bigode') g.rotation.z += Math.sin(t * 1.7) * 0.035 + mola.s * 0.5;
      }
      const c = 1 - pose.claro; matS.color.setRGB(c, c, c);
      for (const m of soltas) {
        const u = m.userData, alc = (13 - u.z) / 13;
        let y = (u.y + pose.rolagem * u.v * 0.5 + 1.2) % 2.4; if (y < 0) y += 2.4; y -= 1.2;
        m.position.set((u.x * meiaL + olhar.x * 0.15 * u.v) * alc * 1.05, y * meiaA * alc, u.z);
        // longe do texto: menores à esquerda no computador e abaixo do topo no celular
        const livre = leve ? Math.min(1, Math.max(0, y * 2.6 - 1.05)) : Math.min(1, Math.max(0.0, (u.x + 0.12) * 3.2));
        const sob = 1 - (pose.baixo || 0) * (y < 0.25 ? 1 : 0); // não cobre as legendas dos trabalhos
        m.scale.setScalar(Math.max(0.0001, u.t * livre * sob));
        m.rotation.set(u.r + t * u.v * 0.5, u.r * 2 + t * u.v * 0.4, u.r);
      }

      renderer.setScissorTest(false); renderer.clear();
      if (pose.corte > 0.001) {
        const x = Math.round(W * pose.corte);
        renderer.setScissorTest(true);
        renderer.setScissor(x, 0, W - x, H); renderer.render(scene, camera);
        scene.overrideMaterial = malha;
        renderer.setScissor(0, 0, x, H); renderer.render(scene, camera);
        scene.overrideMaterial = null;
      } else renderer.render(scene, camera);
    },
  };
  return api;
}
