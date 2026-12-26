// ================= CONFIGURAÇÕES =================
const TOTAL_NUMEROS = 100;
const VALOR_NUMERO = 10;
const numerosVendidos = [3, 17, 42, 77];

let selecionados = [];

const grid = document.getElementById('numbers-grid');
const selectedList = document.getElementById('selected-list');
const totalEl = document.getElementById('total');

// ================= GRADE =================
function criarGrid() {
  for (let i = 1; i <= TOTAL_NUMEROS; i++) {
    const div = document.createElement('div');
    div.className = 'num';
    div.textContent = i;

    if (numerosVendidos.includes(i)) {
      div.classList.add('taken');
    } else {
      div.addEventListener('click', () => toggleNumero(i, div));
    }
    grid.appendChild(div);
  }
}

function toggleNumero(numero, elemento) {
  if (selecionados.includes(numero)) {
    selecionados = selecionados.filter(n => n !== numero);
    elemento.classList.remove('selected');
  } else {
    selecionados.push(numero);
    elemento.classList.add('selected');
  }
  atualizarResumo();
}

function atualizarResumo() {
  selectedList.textContent = selecionados.length === 0
    ? 'nenhum'
    : selecionados.sort((a, b) => a - b).join(', ');

  const total = selecionados.length * VALOR_NUMERO;
  totalEl.textContent = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

document.getElementById('btn-reservar').addEventListener('click', () => {
  if (selecionados.length === 0) {
    alert('Escolha pelo menos um número primeiro!');
    return;
  }
  alert('Números reservados: ' + selecionados.join(', ') +
        '\nTotal: R$ ' + (selecionados.length * VALOR_NUMERO).toFixed(2).replace('.', ','));
});

// Botão verde "GARANTIR MEUS NÚMEROS" leva até a grade
document.getElementById('btn-garantir').addEventListener('click', () => {
  document.querySelector('.numbers').scrollIntoView({ behavior: 'smooth' });
});

criarGrid();
atualizarResumo();

// ================= DRAWER =================
const btnMenu = document.getElementById('btn-menu');
const drawer = document.getElementById('mobile-drawer');
const overlay = document.getElementById('drawer-overlay');

function abrirDrawer() {
  drawer.classList.add('open');
  overlay.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function fecharDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

btnMenu.addEventListener('click', abrirDrawer);
overlay.addEventListener('click', fecharDrawer);

document.querySelectorAll('.drawer-item').forEach(item => {
  item.addEventListener('click', fecharDrawer);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharDrawer();
});

// Abas (Campanhas / Meus títulos) só visual por enquanto
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});