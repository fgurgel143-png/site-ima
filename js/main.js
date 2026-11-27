// Menu no celular
const botao = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
botao.addEventListener('click', () => {
  const aberto = botao.getAttribute('aria-expanded') === 'true';
  botao.setAttribute('aria-expanded', String(!aberto));
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    botao.setAttribute('aria-expanded', 'false');
    menu.classList.remove('aberto');
  }
});

// Carrossel de fotos
const slides = [...document.querySelectorAll('.slide')];
const pontos = document.querySelector('.carrossel__pontos');
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let atual = 0;
let timer;

slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Mostrar foto ${i + 1}`);
  b.addEventListener('click', () => { mostrar(i); reiniciar(); });
  pontos.appendChild(b);
});

function mostrar(i) {
  atual = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('ativo', k === atual));
  [...pontos.children].forEach((p, k) => p.setAttribute('aria-current', String(k === atual)));
}
function reiniciar() {
  clearInterval(timer);
  if (!reduzir) timer = setInterval(() => mostrar(atual + 1), 6000);
}
document.querySelector('.carrossel__seta--ant').addEventListener('click', () => { mostrar(atual - 1); reiniciar(); });
document.querySelector('.carrossel__seta--prox').addEventListener('click', () => { mostrar(atual + 1); reiniciar(); });
const carrossel = document.querySelector('.carrossel');
carrossel.addEventListener('mouseenter', () => clearInterval(timer));
carrossel.addEventListener('mouseleave', reiniciar);
mostrar(0);
reiniciar();

// Abas dos projetos
const abas = [...document.querySelectorAll('[role="tab"]')];
function abrirAba(aba) {
  abas.forEach((a) => {
    const sel = a === aba;
    a.setAttribute('aria-selected', String(sel));
    a.tabIndex = sel ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')).hidden = !sel;
  });
}
abas.forEach((aba, i) => {
  aba.addEventListener('click', () => abrirAba(aba));
  aba.addEventListener('keydown', (e) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    const prox = abas[(i + dir + abas.length) % abas.length];
    abrirAba(prox);
    prox.focus();
  });
});

// Copiar chave PIX
document.querySelectorAll('[data-copiar]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const alvo = document.querySelector(btn.dataset.copiar);
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(alvo.textContent.trim());
      btn.textContent = 'Chave copiada';
    } catch {
      btn.textContent = 'Selecione e copie';
    }
    setTimeout(() => (btn.textContent = original), 2200);
  });
});

// Sombra no topo depois de rolar
const topo = document.querySelector('.topo');
const marcarTopo = () => topo.classList.toggle('rolou', window.scrollY > 40);
window.addEventListener('scroll', marcarTopo, { passive: true });
marcarTopo();

// Diretoria: filtro por grupo e perfil de cada pessoa
const filtros = document.querySelectorAll('.filtro button');
const pessoas = document.querySelectorAll('.pessoa');
filtros.forEach((f) => f.addEventListener('click', () => {
  filtros.forEach((b) => b.setAttribute('aria-pressed', String(b === f)));
  pessoas.forEach((p) => { p.hidden = f.dataset.filtro !== 'todos' && p.dataset.grupo !== f.dataset.filtro; });
}));
const perfil = document.querySelector('.perfil');
const perfilConteudo = perfil.querySelector('.perfil__conteudo');
document.querySelectorAll('.pessoa__btn').forEach((b) => b.addEventListener('click', () => {
  perfilConteudo.replaceChildren(document.getElementById('perfil-' + b.dataset.pessoa).content.cloneNode(true));
  perfil.showModal();
}));
perfil.querySelector('.perfil__fechar').addEventListener('click', () => perfil.close());
perfil.addEventListener('click', (e) => { if (e.target === perfil) perfil.close(); });
