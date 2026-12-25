// Configurações da rifa
const TOTAL_NUMEROS = 100;   // quantidade total de números
const VALOR_NUMERO = 10;     // valor por número em reais

// Números já vendidos (depois vamos substituir por dados reais)
const numerosVendidos = [3, 17, 42, 77];

// Números que o usuário selecionou
let selecionados = [];

const grid = document.getElementById('numbers-grid');
const selectedList = document.getElementById('selected-list');
const totalEl = document.getElementById('total');

// Cria os botões de número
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

// Seleciona / desmarca um número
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

// Atualiza o texto de resumo e total
function atualizarResumo() {
  if (selecionados.length === 0) {
    selectedList.textContent = 'nenhum';
  } else {
    selectedList.textContent = selecionados.sort((a, b) => a - b).join(', ');
  }
  const total = selecionados.length * VALOR_NUMERO;
  totalEl.textContent = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

// Botão de reservar
document.getElementById('btn-reservar').addEventListener('click', () => {
  if (selecionados.length === 0) {
    alert('Escolha pelo menos um número primeiro!');
    return;
  }
  alert('Números reservados: ' + selecionados.join(', ') +
        '\nTotal: R$ ' + (selecionados.length * VALOR_NUMERO).toFixed(2).replace('.', ',') +
        '\n\n(Próximo passo: integrar com o Pix e salvar no banco)');
});

criarGrid();
atualizarResumo();