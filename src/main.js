import gsap from 'gsap';
import Lenis from 'lenis';
import { criarBoneco } from './boneco.js';
import { contato, projetos, reel } from './projetos.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const estreito = matchMedia('(max-width: 820px)');
const toque = matchMedia('(hover: none)').matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const suave = (t) => t * t * (3 - 2 * t);

/* ---------- cartões dos projetos ---------- */
const trilho = $('#trilho');
projetos.forEach((p, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button class="cartao" type="button" style="--cor:${p.cor}">
    <span class="quadro"></span>
    <span class="nome">${p.titulo}</span><span class="tipo">${p.tipo}</span><span class="nota">${p.nota}</span></button>`;
  const q = $('.quadro', li), v0 = p.videos[0];
  const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.src = p.capa; img.onerror = () => img.remove(); q.append(img);
  if (v0.previa) {
    const v = Object.assign(document.createElement('video'), { src: v0.previa, muted: true, loop: true, playsInline: true, preload: 'none' });
    q.append(v);
    const ir = () => { v.play().then(() => v.classList.add('on')).catch(() => {}); }, parar = () => { v.pause(); v.classList.remove('on'); };
    if (toque) new IntersectionObserver(([e]) => (e.intersectionRatio > 0.7 && !calmo ? ir() : parar()), { threshold: [0, 0.7] }).observe(q);
    else { const b = $('button', li); b.addEventListener('pointerenter', ir); b.addEventListener('pointerleave', parar); b.addEventListener('focus', ir); b.addEventListener('blur', parar); }
  }
  $('button', li).addEventListener('click', () => abrir(p));
  trilho.append(li);
});

/* ---------- janela de vídeo ---------- */
const janela = $('#janela'), palco = $('#palco');
function tocar(p, i) {
  const v = p.videos[i]; palco.replaceChildren();
  if (v.arquivo) palco.append(Object.assign(document.createElement('video'), { src: v.arquivo, controls: true, autoplay: true, playsInline: true }));
  else palco.append(Object.assign(document.createElement('iframe'), { src: `https://www-ccv.adobe.io/v1/player/ccv/${v.video}/embed?api_key=behance1&bgcolor=%23000`, allow: 'autoplay; fullscreen', title: p.titulo }));
  $$('#partes button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
function abrir(p) {
  $('#janela-titulo').textContent = p.titulo; $('#janela-link').href = p.link;
  $('#partes').replaceChildren(...(p.videos.length > 1 ? p.videos.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = `Vídeo ${i + 1}`; b.onclick = () => tocar(p, i); return b; }) : []));
  janela.showModal(); lenis?.stop(); tocar(p, 0);
}
janela.addEventListener('close', () => { palco.replaceChildren(); lenis?.start(); });
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
$('#fechar').onclick = () => janela.close();
$('#tocar-reel').onclick = () => abrir(reel);
if (reel.videos[0].previa) {
  const v = Object.assign(document.createElement('video'), { src: reel.videos[0].previa, muted: true, loop: true, playsInline: true, preload: 'metadata' });
  $('#tocar-reel .tela').append(v);
  new IntersectionObserver(([e]) => (e.isIntersecting && !calmo ? v.play().catch(() => {}) : v.pause())).observe(v);
}

/* ---------- pedido de orçamento ---------- */
const escolha = { o: 'uma animação de logo', p: 'sem pressa' };
const atualizar = () => {
  const txt = `Oi, Gur! Vi o seu site e preciso de ${escolha.o}. Prazo: ${escolha.p}.`;
  $('#recado').textContent = txt;
  $('#zap').href = `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(txt)}`;
  $('#email').href = `mailto:${contato.email}?subject=${encodeURIComponent('Orçamento pelo site')}&body=${encodeURIComponent(txt)}`;
};
$('#email').textContent = contato.email;
$$('#orcamento input').forEach((i) => i.addEventListener('change', () => { escolha[i.name] = i.value; atualizar(); }));
atualizar();

/* ---------- títulos letra por letra ---------- */
$$('[data-letras]').forEach((h) => {
  const txt = h.textContent.trim().replace(/\s+/g, ' '); h.setAttribute('aria-label', txt); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', h.tagName[1]);
  h.innerHTML = txt.split(' ').map((w) => `<span class="pal" aria-hidden="true">${[...w].map((c) => `<span class="let">${c}</span>`).join('')}</span>`).join(' ');
});
const revelar = (h) => gsap.fromTo($$('.let', h), { yPercent: 110, rotate: 14, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.016 });
if (!calmo) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); revelar(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  $$('[data-letras]').forEach((h) => { gsap.set($$('.let', h), { opacity: 0 }); if (!h.closest('#inicio')) io.observe(h); });
}

/* ---------- capítulos, poses e cores ---------- */
// x,y em meia-tela
const caps = [
  { id: 'inicio', cor: '#140c2b', d: { x: 0.55, y: 0.04, s: 1, rx: 0.02, ry: -0.34 }, m: { x: 0, y: 0.4, s: 0.56, rx: 0, ry: -0.2 } },
  { id: 'reel', cor: '#08070c', d: { x: -0.66, y: 0.5, s: 0.42, rx: 0.1, ry: 0.5 }, m: { x: 0.56, y: 0.66, s: 0.24, rx: 0, ry: -0.4 } },
  { id: 'trabalhos', cor: '#3a14a8', d: { x: 0.82, y: 0.64, s: 0.3, rx: 0.15, ry: -0.5 }, m: { x: 0.68, y: 0.66, s: 0.2, rx: 0, ry: -0.4 } },
  { id: 'ia', cor: '#07142f', d: { x: 0.47, y: 0.04, s: 0.84, rx: 0.16, ry: -0.78, ex: 1, corte: 1 }, m: { x: -0.05, y: 0.36, s: 0.46, rx: 0.14, ry: -0.72, ex: 0.8, corte: 1 } },
  { id: 'servicos', cor: '#d3163a', d: { x: 0.56, y: 0.02, s: 0.95, rx: 0, ry: -0.3 }, m: { x: 0.62, y: 0.7, s: 0.24, rx: 0, ry: -0.3 } },
  { id: 'contato', cor: '#ffffff', claro: 1, d: { x: 0.56, y: 0.12, s: 0.95, rx: 0, ry: -0.24 }, m: { x: 0.62, y: 0.6, s: 0.24, rx: 0, ry: -0.3 } },
].map((c) => ({ ...c, el: document.getElementById(c.id) }));

/* ---------- antes e depois ---------- */
const faixa = $('#corte'), corte = { v: 0.5 };
const medirCorte = () => { // a divisão da tela fica exatamente sob a bolinha
  const r = faixa.getBoundingClientRect(); corte.v = (r.left + 15 + (r.width - 30) * (faixa.value / 100)) / innerWidth;
};
faixa.addEventListener('input', medirCorte);

let vh = innerHeight, sobra = 0, maxRol = 1;
const pista = $('#pista'), secT = $('#trabalhos');
function medir() {
  vh = innerHeight;
  const horizontal = !estreito.matches;
  document.documentElement.classList.toggle('horizontal', horizontal);
  sobra = horizontal ? Math.max(0, trilho.scrollWidth - pista.clientWidth) : 0;
  secT.style.height = horizontal ? `${vh + sobra}px` : '';
  if (!horizontal) trilho.style.transform = '';
  const y = scrollY;
  caps.forEach((c) => { const r = c.el.getBoundingClientRect(); c.topo = r.top + y; c.alt = r.height; });
  medirCorte();
  maxRol = Math.max(1, document.documentElement.scrollHeight - vh);
  const marcos = [...caps.map((c) => Math.min(c.topo, maxRol)), maxRol];
  // o último capítulo precisa de um trecho visível na régua
  $$('#camadas a').forEach((a, i) => { a.style.left = `${(marcoR(marcos, i)) * 100}%`; a.style.width = `${(marcoR(marcos, i + 1) - marcoR(marcos, i)) * 100}%`; });
}
const ULT = 0.1;
const marcoR = (m, i) => (i >= caps.length ? 1 : (m[i] / maxRol) * (1 - ULT));

const fundo = $('#fundo'), cortina = $('#cortina'), agulha = $('#agulha'), tempo = $('#tempo'), linhas = $$('#camadas a');
const mouse = { x: 0, y: 0 };
const pose = {};
let atual = -1;
function calcular(y) {
  let i = 0; while (i < caps.length - 1 && y >= caps[i + 1].topo) i++;
  const a = caps[i], b = caps[i + 1], q = estreito.matches ? 'm' : 'd';
  const t = b ? lim((y - (b.topo - vh)) / vh) : 0, s = suave(t);
  const solto = (c) => { // acompanha a página quando a seção não é fixa
    if (q === 'm') return ((y - c.topo) / vh) * 2;
    return c.id === 'reel' || c.id === 'trabalhos' ? 0 : Math.max(0, ((y - c.topo) / vh) * 2) * (c.alt > vh * 1.05 ? 1 : 0);
  };
  const A = a[q], B = (b || a)[q];
  pose.x = mix(A.x, B.x, s);
  pose.y = mix(A.y + solto(a), b ? B.y + (q === 'm' ? solto(b) : 0) : B.y, s);
  for (const k of ['s', 'rx', 'ry']) pose[k] = mix(A[k], B[k], s);
  if (q === 'd') pose.s *= Math.min(1, innerWidth / vh / 1.72); // janelas mais quadradas: boneco menor, longe do texto
  pose.ry += Math.sin(t * Math.PI) * 1.1; // giro na passagem
  pose.ex = mix(A.ex || 0, B.ex || 0, s);
  pose.corte = mix(A.corte || 0, B.corte || 0, lim(t * 1.6 - 0.3)) * corte.v;
  pose.claro = mix(a.claro || 0, (b || a).claro || 0, suave(lim(t * 2 - 0.6)));
  pose.rolagem = y / vh;
  // transição em círculo, subindo da agulha
  const pr = y / maxRol;
  fundo.style.backgroundColor = a.cor;
  cortina.style.backgroundColor = (b || a).cor;
  cortina.style.clipPath = `circle(${suave(lim(t * 1.25)) * 150}% at ${pr * 100}% 100%)`;
  const ativo = t > 0.5 && b ? i + 1 : i;
  if (ativo !== atual) {
    atual = ativo; linhas.forEach((l, j) => (j === ativo ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    document.documentElement.classList.toggle('claro', !!caps[ativo].claro);
  }
  agulha.style.left = `${pr * 100}%`;
  const q24 = Math.round(pr * 32 * 24); tempo.textContent = `00:${String(Math.floor(q24 / 24)).padStart(2, '0')}:${String(q24 % 24).padStart(2, '0')}`;
  if (sobra) trilho.style.transform = `translate3d(${-lim((y - secT.offsetTop) / sobra) * sobra}px,0,0)`;
}

/* ---------- rolagem ---------- */
const lenis = calmo ? null : new Lenis({ lerp: 0.11, anchors: false });
const irPara = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo(0, y));
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const c = caps.find((k) => '#' + k.id === a.getAttribute('href')); if (!c) return;
  e.preventDefault(); irPara(c.topo); history.replaceState(null, '', '#' + c.id);
}));
trilho.addEventListener('focusin', (e) => {
  if (!sobra || !e.target.matches(':focus-visible')) return;
  pista.scrollLeft = 0; irPara(secT.offsetTop + lim(e.target.closest('li').offsetLeft - pista.clientWidth * 0.3, 0, sobra));
});

/* ---------- 3D ---------- */
let boneco = null;
try { boneco = criarBoneco($('#cena'), { leve: estreito.matches || toque }); } catch { document.documentElement.classList.add('sem3d'); }
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = 1 - (e.clientY / innerHeight) * 2; } });
addEventListener('click', (e) => { if (!e.target.closest('a,button,input,label,dialog')) boneco?.cutucar(); });

medir(); document.fonts?.ready.then(medir); addEventListener('load', medir);
let larg = innerWidth;
addEventListener('resize', () => { if (toque && innerWidth === larg) return; larg = innerWidth; boneco?.resize(); medir(); });
new ResizeObserver(medir).observe($('main'));

/* ---------- abertura ---------- */
const P = boneco?.partes;
const montar = () => {
  $('#abertura').remove(); document.documentElement.classList.add('pronto');
  if (!P) return;
  const ordem = ['bigode', 'olhoE', 'olhoD', 'pupE', 'pupD', 'sobE', 'sobD'];
  ordem.forEach((n, i) => {
    if (calmo) { P[n].userData.pop = 1; return; }
    gsap.to(P[n].userData, { pop: 1, duration: 0.9, delay: i * 0.07, ease: 'elastic.out(1,0.5)' });
    if (n[0] === 's') gsap.fromTo(P[n].userData, { dy: 0.9 }, { dy: 0, duration: 0.7, delay: 0.3 + i * 0.07, ease: 'bounce.out' });
  });
};
if (calmo || scrollY > vh * 0.5) montar();
else {
  lenis.stop();
  gsap.timeline({ onComplete: () => lenis.start() })
    .from('#abertura path, #abertura rect', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.2)', stagger: 0.07 })
    .to('#abertura svg', { scaleY: 0.86, scaleX: 1.1, y: 18, duration: 0.16, ease: 'power2.in' }, '+=0.15')
    .to('#abertura svg', { scaleY: 1.1, scaleX: 0.94, y: -innerHeight, duration: 0.5, ease: 'power3.in' })
    .to('#abertura', { clipPath: 'circle(0% at 50% 0%)', duration: 0.6, ease: 'power3.inOut' }, '-=0.25')
    .add(montar).add(() => revelar($('#inicio h1')), '<')
    .from('#inicio .sub, #inicio .acoes', { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '<0.25');
}

let t0 = performance.now(), tt = 0;
function quadro(agora) {
  const dt = Math.min(0.05, (agora - t0) / 1000); t0 = agora; if (!calmo) tt += dt;
  lenis?.raf(agora); calcular(scrollY);
  if (toque && !calmo) { mouse.x = Math.sin(tt * 0.6) * 0.6; mouse.y = Math.sin(tt * 0.43) * 0.4; }
  if (!document.hidden && !janela.open) boneco?.desenhar(tt, dt, pose, mouse);
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
