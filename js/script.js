// ================= CONFIG =================
const TOTAL_NUMEROS = 5000;
const POR_PAGINA = 100;
const VALOR_NUMERO = 0.48;

// Números já comprados (exemplo)
const numerosVendidos = [3, 17, 42, 77, 120, 350, 999, 1500, 4321];

let paginaAtual = 1;
let selecionados = [];

const grid = document.getElementById('numbers-grid');
const pagination = document.getElementById('pagination');
const totalBar = document.getElementById('total-bar');

// ================= GRADE =================
function renderizarPagina() {
  grid.innerHTML = '';

  const inicio = (paginaAtual - 1) * POR_PAGINA + 1;
  const fim = Math.min(paginaAtual * POR_PAGINA, TOTAL_NUMEROS);

  for (let i = inicio; i <= fim; i++) {
    const div = document.createElement('div');
    div.className = 'num';
    div.textContent = i;

    if (numerosVendidos.includes(i)) {
      div.classList.add('taken');
    } else {
      if (selecionados.includes(i)) div.classList.add('selected');
      div.addEventListener('click', () => toggleNumero(i, div));
    }
    grid.appendChild(div);
  }

  renderizarPaginacao();
}

function toggleNumero(numero, elemento) {
  if (selecionados.includes(numero)) {
    selecionados = selecionados.filter(n => n !== numero);
    elemento.classList.remove('selected');
  } else {
    selecionados.push(numero);
    elemento.classList.add('selected');
  }
  atualizarTotal();
}

function atualizarTotal() {
  const total = selecionados.length * VALOR_NUMERO;
  totalBar.textContent = total.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  });
}

// ================= PAGINAÇÃO =================
function renderizarPaginacao() {
  pagination.innerHTML = '';
  const totalPaginas = Math.ceil(TOTAL_NUMEROS / POR_PAGINA);

  // Anterior
  const prev = document.createElement('button');
  prev.className = 'page-btn arrow-prev';
  prev.innerHTML = '‹';
  prev.disabled = paginaAtual === 1;
  prev.addEventListener('click', () => irParaPagina(paginaAtual - 1));
  pagination.appendChild(prev);

  let paginas = [];
  if (paginaAtual <= 3) {
    paginas = [1, 2, 3, 4, 5];
  } else if (paginaAtual >= totalPaginas - 2) {
    paginas = [totalPaginas - 4, totalPaginas - 3, totalPaginas - 2, totalPaginas - 1, totalPaginas];
  } else {
    paginas = [paginaAtual - 2, paginaAtual - 1, paginaAtual, paginaAtual + 1, paginaAtual + 2];
  }

  paginas.forEach(p => {
    if (p < 1 || p > totalPaginas) return;
    const b = document.createElement('button');
    b.className = 'page-btn' + (p === paginaAtual ? ' active' : '');
    b.textContent = p;
    b.addEventListener('click', () => irParaPagina(p));
    pagination.appendChild(b);
  });

  if (paginaAtual < totalPaginas - 2) {
    const dots = document.createElement('span');
    dots.className = 'page-dots';
    dots.textContent = '…';
    pagination.appendChild(dots);

    const last = document.createElement('button');
    last.className = 'page-btn';
    last.textContent = totalPaginas;
    last.addEventListener('click', () => irParaPagina(totalPaginas));
    pagination.appendChild(last);
  }

  // Próximo
  const next = document.createElement('button');
  next.className = 'page-btn arrow-next';
  next.innerHTML = '›';
  next.disabled = paginaAtual === totalPaginas;
  next.addEventListener('click', () => irParaPagina(paginaAtual + 1));
  pagination.appendChild(next);
}

function irParaPagina(p) {
  const totalPaginas = Math.ceil(TOTAL_NUMEROS / POR_PAGINA);
  if (p < 1 || p > totalPaginas) return;
  paginaAtual = p;
  renderizarPagina();
  document.getElementById('numeros').scrollIntoView({ behavior: 'smooth' });
}

renderizarPagina();
atualizarTotal();

// ================= COUNTDOWN (7 DIAS) =================
const target = new Date();
target.setDate(target.getDate() + 7);

function atualizarCountdown() {
  const agora = new Date();
  let diff = target - agora;
  if (diff < 0) diff = 0;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const min = Math.floor((diff / (1000 * 60)) % 60);
  const seg = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-d').textContent = String(dias).padStart(2, '0');
  document.getElementById('cd-h').textContent = String(horas).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(min).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(seg).padStart(2, '0');
}
atualizarCountdown();
setInterval(atualizarCountdown, 1000);

// ================= DRAWER =================
const btnMenu = document.getElementById('btn-menu');
const drawer = document.getElementById('mobile-drawer');
const overlay = document.getElementById('drawer-overlay');

function abrirDrawer() {
  drawer.classList.add('open'); overlay.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function fecharDrawer() {
  drawer.classList.remove('open'); overlay.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

btnMenu.addEventListener('click', abrirDrawer);
overlay.addEventListener('click', fecharDrawer);
document.querySelectorAll('.drawer-item').forEach(item => item.addEventListener('click', fecharDrawer));
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharDrawer(); });

// ================= ABAS PRINCIPAIS + CAMPANHAS =================
const tabCampanhas = document.getElementById('tab-campanhas');
const tabBilhetes = document.getElementById('tab-bilhetes');
const campanhasScreen = document.getElementById('campanhas-screen');

function abrirCampanhas() {
  campanhasScreen.classList.add('active');
  document.body.classList.add('campanhas-open');
  tabCampanhas.classList.add('active');
  tabBilhetes.classList.remove('active');
}

function abrirBilhetes() {
  campanhasScreen.classList.remove('active');
  document.body.classList.remove('campanhas-open');
  tabCampanhas.classList.remove('active');
  tabBilhetes.classList.add('active');
}

tabCampanhas.addEventListener('click', abrirCampanhas);
tabBilhetes.addEventListener('click', abrirBilhetes);

// Ao carregar a página, abre a tela de Campanhas por padrão (já que a aba Campanhas começa ativa)
abrirCampanhas();

// Filtros de campanhas (Ativos / Concluídos / Em breve)
document.querySelectorAll('.cf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.dataset.filter;
    const cards = document.querySelectorAll('.campanha-card');

    cards.forEach(card => {
      if (filtro === 'ativos') {
        card.style.display = card.querySelector('.campanha-status.ativo') ? 'flex' : 'none';
      } else {
        card.style.display = 'none'; // ainda sem campanhas nessas abas
      }
    });
  });
});

// Link "Sorteios" no drawer abre a tela de Campanhas
const drawerSorteios = document.getElementById('drawer-sorteios');
if (drawerSorteios) {
  drawerSorteios.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirCampanhas();
  });
}

// ================= MODAL PIX =================
const modalPix = document.getElementById('modal-pix');
const btnProsseguir = document.getElementById('btn-prosseguir');
const btnClosePix = document.getElementById('btn-close-pix');
const pixValor = document.getElementById('pix-valor');

btnProsseguir.addEventListener('click', () => {
  if (selecionados.length === 0) {
    alert('Selecione pelo menos um número para prosseguir.');
    return;
  }
  const total = selecionados.length * VALOR_NUMERO;
  pixValor.textContent = total.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  });
  modalPix.classList.add('open');
  modalPix.setAttribute('aria-hidden', 'false');
});

function fecharModalPix() {
  modalPix.classList.remove('open');
  modalPix.setAttribute('aria-hidden', 'true');
}
btnClosePix.addEventListener('click', fecharModalPix);
modalPix.addEventListener('click', e => {
  if (e.target === modalPix) fecharModalPix();
});

document.getElementById('btn-copy-pix').addEventListener('click', () => {
  const key = document.getElementById('pix-key').textContent;
  navigator.clipboard.writeText(key).then(() => {
    const btn = document.getElementById('btn-copy-pix');
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = 'Copiar', 1800);
  });
});

document.getElementById('btn-confirm-pix').addEventListener('click', () => {
  alert('Pagamento em análise. Assim que confirmado, seus números serão liberados automaticamente.');
  fecharModalPix();
});

// ================= MODAL COMUNIDADE =================
const modalCommunity = document.getElementById('modal-community');
const btnCommunity = document.getElementById('btn-community');
const btnCloseCommunity = document.getElementById('btn-close-community');
const btnGoNumbers = document.getElementById('btn-go-numbers');

btnCommunity.addEventListener('click', () => {
  modalCommunity.classList.add('open');
  modalCommunity.setAttribute('aria-hidden', 'false');
});

function fecharModalCommunity() {
  modalCommunity.classList.remove('open');
  modalCommunity.setAttribute('aria-hidden', 'true');
}
btnCloseCommunity.addEventListener('click', fecharModalCommunity);
modalCommunity.addEventListener('click', e => {
  if (e.target === modalCommunity) fecharModalCommunity();
});
btnGoNumbers.addEventListener('click', () => {
  fecharModalCommunity();
  abrirBilhetes(); // garante que a tela de números esteja visível
  document.getElementById('numeros').scrollIntoView({ behavior: 'smooth' });
});