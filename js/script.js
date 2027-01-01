// ================= CONFIG =================
const TOTAL_NUMEROS = 5000;
const POR_PAGINA = 100;
const VALOR_NUMERO = 0.48;

// Lista ampliada de números já comprados (em vermelho)
const numerosVendidos = [
  3, 7, 12, 17, 21, 28, 33, 42, 45, 51,
  56, 63, 67, 74, 77, 81, 88, 92, 95, 99,
  104, 110, 118, 120, 127, 134, 141, 150, 158, 165,
  173, 180, 189, 197, 205, 214, 222, 231, 240, 250,
  263, 271, 280, 290, 301, 312, 324, 335, 346, 350,
  362, 374, 386, 398, 410, 422, 435, 447, 460, 472,
  485, 498, 512, 527, 541, 555, 570, 585, 601, 618,
  635, 652, 670, 688, 707, 726, 745, 765, 785, 806,
  828, 850, 873, 896, 920, 945, 970, 995, 1020, 1045,
  1070, 1095, 1120, 1145, 1170, 1195, 1220, 1245, 1270, 1295,
  1320, 1345, 1370, 1395, 1420, 1445, 1470, 1495, 1500, 1520,
  1550, 1580, 1610, 1640, 1670, 1700, 1730, 1760, 1790, 1820,
  1850, 1880, 1910, 1940, 1970, 2000, 2030, 2060, 2090, 2120,
  2150, 2180, 2210, 2240, 2270, 2300, 2330, 2360, 2390, 2420,
  2450, 2480, 2510, 2540, 2570, 2600, 2630, 2660, 2690, 2720,
  2750, 2780, 2810, 2840, 2870, 2900, 2930, 2960, 2990, 3020,
  3050, 3080, 3110, 3140, 3170, 3200, 3230, 3260, 3290, 3320,
  3350, 3380, 3410, 3440, 3470, 3500, 3530, 3560, 3590, 3620,
  3650, 3680, 3710, 3740, 3770, 3800, 3830, 3860, 3890, 3920,
  3950, 3980, 4010, 4040, 4070, 4100, 4130, 4160, 4190, 4220,
  4250, 4280, 4321, 4350, 4380, 4410, 4440, 4470, 4500, 4530,
  4560, 4590, 4620, 4650, 4680, 4710, 4740, 4770, 4800, 4830,
  4860, 4890, 4920, 4950, 4980
];

let paginaAtual = 1;
let selecionados = [];
let numeroBuscado = null;

const grid = document.getElementById('numbers-grid');
const pagination = document.getElementById('pagination');
const totalBar = document.getElementById('total-bar');

// ================= TOAST =================
function mostrarToast(mensagem, duracao = 3000) {
  const toast = document.getElementById('toast') || document.getElementById('toast-global');
  if (!toast) return;
  const texto = toast.querySelector('.toast-text') || toast;
  texto.textContent = mensagem;
  toast.setAttribute('aria-hidden', 'false');
  toast.classList.remove('show');
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
    toast.setAttribute('aria-hidden', 'true');
  }, duracao);
}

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

  if (numeroBuscado !== null) {
    destacarNumero(numeroBuscado);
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
  if (elemento.classList.contains('searched')) {
    elemento.classList.remove('searched');
  }
  atualizarTotal();
}

function atualizarTotal() {
  const total = selecionados.length * VALOR_NUMERO;
  totalBar.textContent = total.toLocaleString('pt-BR', {
    style: 'currency', currency: 'BRL'
  });
}

// ================= PAGINAÇÃO (apenas setas) =================
function renderizarPaginacao() {
  pagination.innerHTML = '';
  const totalPaginas = Math.ceil(TOTAL_NUMEROS / POR_PAGINA);

  const prev = document.createElement('button');
  prev.className = 'page-btn arrow-prev';
  prev.innerHTML = '‹';
  prev.disabled = paginaAtual === 1;
  prev.addEventListener('click', () => irParaPagina(paginaAtual - 1, false));

  const next = document.createElement('button');
  next.className = 'page-btn arrow-next';
  next.innerHTML = '›';
  next.disabled = paginaAtual === totalPaginas;
  next.addEventListener('click', () => irParaPagina(paginaAtual + 1, false));

  pagination.appendChild(prev);
  pagination.appendChild(next);
}

function irParaPagina(p, scroll = false) {
  const totalPaginas = Math.ceil(TOTAL_NUMEROS / POR_PAGINA);
  if (p < 1 || p > totalPaginas) return;
  paginaAtual = p;
  renderizarPagina();
  if (scroll) {
    document.getElementById('numeros').scrollIntoView({ behavior: 'smooth' });
  }
}

function destacarNumero(numero) {
  const elementos = document.querySelectorAll('.num');
  elementos.forEach(el => {
    el.classList.remove('searched');
    if (parseInt(el.textContent, 10) === numero) {
      el.classList.add('searched');
    }
  });
}

renderizarPagina();
atualizarTotal();

// ================= FERRAMENTAS DE BUSCA / CASA =================
const btnHomePage = document.getElementById('btn-home-page');
if (btnHomePage) {
  btnHomePage.addEventListener('click', () => {
    numeroBuscado = null;
    irParaPagina(1, false);
  });
}

const btnSearchNumber = document.getElementById('btn-search-number');
const numberSearchBox = document.getElementById('number-search');
const inputSearchNumber = document.getElementById('input-search-number');
const btnGoSearch = document.getElementById('btn-go-search');

if (btnSearchNumber && numberSearchBox) {
  btnSearchNumber.addEventListener('click', () => {
    numberSearchBox.classList.toggle('open');
    if (numberSearchBox.classList.contains('open') && inputSearchNumber) {
      inputSearchNumber.focus();
    }
  });
}

if (btnGoSearch && inputSearchNumber) {
  const buscarNumero = () => {
    const n = parseInt(inputSearchNumber.value, 10);
    if (!n || n < 1 || n > TOTAL_NUMEROS) {
      mostrarToast('Informe um número entre 1 e ' + TOTAL_NUMEROS + '.');
      return;
    }
    numeroBuscado = n;
    const paginaDestino = Math.ceil(n / POR_PAGINA);
    irParaPagina(paginaDestino, false);
    numberSearchBox.classList.remove('open');
    inputSearchNumber.value = '';
  };

  btnGoSearch.addEventListener('click', buscarNumero);
  inputSearchNumber.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      buscarNumero();
    }
  });
}

// ================= COUNTDOWN (17 DIAS PERSISTENTE) =================
const COUNTDOWN_KEY = 'raffle7_countdown_target';
let target;

try {
  const salvo = localStorage.getItem(COUNTDOWN_KEY);
  if (salvo && !isNaN(Number(salvo))) {
    target = new Date(Number(salvo));
  } else {
    target = new Date();
    target.setDate(target.getDate() + 17);
    localStorage.setItem(COUNTDOWN_KEY, target.getTime().toString());
  }
} catch (_) {
  target = new Date();
  target.setDate(target.getDate() + 17);
}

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

// ================= TELAS / ABAS =================
const tabCampanhas = document.getElementById('tab-campanhas');
const tabBilhetes = document.getElementById('tab-bilhetes');
const campanhasScreen = document.getElementById('campanhas-screen');
const bilhetesScreen = document.getElementById('bilhetes-screen');
const ganhadoresScreen = document.getElementById('ganhadores-screen');
const artigosScreen = document.getElementById('artigos-screen');
const suporteScreen = document.getElementById('suporte-screen');
const cadastroScreen = document.getElementById('cadastro-screen');
const recuperarScreen = document.getElementById('recuperar-screen');

const todasTelas = [
  campanhasScreen, bilhetesScreen, ganhadoresScreen,
  artigosScreen, suporteScreen, cadastroScreen, recuperarScreen
];

function esconderTodasTelas() {
  todasTelas.forEach(el => el && el.classList.remove('active'));
  document.body.classList.remove(
    'campanhas-open', 'bilhetes-open', 'ganhadores-open', 'artigos-open',
    'suporte-open', 'cadastro-open', 'recuperar-open'
  );
  tabCampanhas.classList.remove('active');
  tabBilhetes.classList.remove('active');
}

function abrirCampanhaTV() {
  esconderTodasTelas();
}

function abrirCampanhas() {
  esconderTodasTelas();
  campanhasScreen.classList.add('active');
  document.body.classList.add('campanhas-open');
  tabCampanhas.classList.add('active');
}

function abrirBilhetes() {
  esconderTodasTelas();
  bilhetesScreen.classList.add('active');
  document.body.classList.add('bilhetes-open');
  tabBilhetes.classList.add('active');
}

function abrirGanhadores() {
  esconderTodasTelas();
  ganhadoresScreen.classList.add('active');
  document.body.classList.add('ganhadores-open');
}

function abrirArtigos() {
  esconderTodasTelas();
  artigosScreen.classList.add('active');
  document.body.classList.add('artigos-open');
}

function abrirSuporte() {
  esconderTodasTelas();
  suporteScreen.classList.add('active');
  document.body.classList.add('suporte-open');
}

function abrirCadastro() {
  esconderTodasTelas();
  cadastroScreen.classList.add('active');
  document.body.classList.add('cadastro-open');
}

function abrirRecuperar() {
  esconderTodasTelas();
  recuperarScreen.classList.add('active');
  document.body.classList.add('recuperar-open');
}

tabCampanhas.addEventListener('click', abrirCampanhas);
tabBilhetes.addEventListener('click', abrirBilhetes);

abrirCampanhaTV();

// Filtros (Ativos / Concluídos / Em breve)
const panes = {
  ativos: document.getElementById('pane-ativos'),
  concluidos: document.getElementById('pane-concluidos'),
  embreve: document.getElementById('pane-em-breve')
};

document.querySelectorAll('.cf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.dataset.filter;
    Object.values(panes).forEach(p => p && p.classList.remove('active'));
    if (panes[filtro]) panes[filtro].classList.add('active');
  });
});

// Links do drawer
const drawerSorteios = document.getElementById('drawer-sorteios');
if (drawerSorteios) {
  drawerSorteios.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirCampanhas();
  });
}

const drawerInicio = document.getElementById('drawer-inicio');
if (drawerInicio) {
  drawerInicio.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirCampanhaTV();
  });
}

const drawerMeusNumeros = document.getElementById('drawer-meus-numeros');
if (drawerMeusNumeros) {
  drawerMeusNumeros.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirBilhetes();
  });
}

const drawerGanhadores = document.getElementById('drawer-ganhadores');
if (drawerGanhadores) {
  drawerGanhadores.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirGanhadores();
  });
}

const drawerArtigos = document.getElementById('drawer-artigos');
if (drawerArtigos) {
  drawerArtigos.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirArtigos();
  });
}

const drawerSuporte = document.getElementById('drawer-suporte');
if (drawerSuporte) {
  drawerSuporte.addEventListener('click', (e) => {
    e.preventDefault();
    fecharDrawer();
    abrirSuporte();
  });
}

const topbarSuporte = document.getElementById('topbar-suporte');
if (topbarSuporte) {
  topbarSuporte.addEventListener('click', (e) => {
    e.preventDefault();
    abrirSuporte();
  });
}

const topbarLogo = document.getElementById('topbar-logo');
if (topbarLogo) {
  topbarLogo.addEventListener('click', (e) => {
    e.preventDefault();
    abrirCampanhaTV();
  });
}

// Botão "Ver campanhas ativas"
const btnVerAtivas = document.getElementById('btn-ver-ativas');
if (btnVerAtivas) {
  btnVerAtivas.addEventListener('click', () => {
    document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
    const btnAtivos = document.querySelector('.cf-btn[data-filter="ativos"]');
    if (btnAtivos) btnAtivos.classList.add('active');
    Object.values(panes).forEach(p => p && p.classList.remove('active'));
    if (panes.ativos) panes.ativos.classList.add('active');
  });
}

// Card da TV -> volta para campanha TV
const campanhaTvCard = document.getElementById('campanha-tv-card');
if (campanhaTvCard) {
  campanhaTvCard.addEventListener('click', () => {
    abrirCampanhaTV();
  });
}

// Botão "Buscar minhas compras"
const btnBuscarCompras = document.getElementById('btn-buscar-compras');
if (btnBuscarCompras) {
  btnBuscarCompras.addEventListener('click', () => {
    mostrarToast('Em breve: consulta de compras por CPF/e-mail/telefone.');
  });
}

// ================= SUPORTE =================
const supMensagem = document.getElementById('sup-mensagem');
const supCharCount = document.getElementById('sup-char-count');
if (supMensagem && supCharCount) {
  supMensagem.addEventListener('input', () => {
    const len = supMensagem.value.length;
    supCharCount.textContent = `Mínimo de 20 caracteres · ${len}/1000`;
    supCharCount.classList.toggle('warn', len > 0 && len < 20);
  });
}

const suporteForm = document.getElementById('suporte-form');
if (suporteForm) {
  suporteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('sup-nome').value.trim();
    const telefone = document.getElementById('sup-telefone').value.trim();
    const email = document.getElementById('sup-email').value.trim();
    const sorteio = document.getElementById('sup-sorteio').value;
    const mensagem = document.getElementById('sup-mensagem').value.trim();

    if (!nome) return mostrarToast('Informe seu nome completo.');
    if (!telefone && !email) return mostrarToast('Informe pelo menos telefone ou e-mail para contato.');
    if (!sorteio) return mostrarToast('Selecione o sorteio relacionado.');
    if (mensagem.length < 20) return mostrarToast('Descreva sua mensagem com pelo menos 20 caracteres.');

    mostrarToast('Mensagem enviada com sucesso! Nossa equipe responderá em breve pelo contato informado.');
    suporteForm.reset();
    if (supCharCount) supCharCount.textContent = 'Mínimo de 20 caracteres · 0/1000';
  });
}

// ================= CRIAR CONTA (LOCALSTORAGE) =================
const CADASTRO_KEY = 'raffle7_usuario';

function salvarUsuarioLocal(usuario) {
  try { localStorage.setItem(CADASTRO_KEY, JSON.stringify(usuario)); } catch (_) {}
}
function obterUsuarioLocal() {
  try { return JSON.parse(localStorage.getItem(CADASTRO_KEY) || 'null'); } catch (_) { return null; }
}

function atualizarDrawerUsuario() {
  const usuario = obterUsuarioLocal();
  const authBox = document.querySelector('.drawer-auth');
  if (!authBox) return;

  const antigo = authBox.parentElement.querySelector('.drawer-user');
  if (antigo) antigo.remove();

  if (usuario) {
    authBox.style.display = 'none';
    const box = document.createElement('div');
    box.className = 'drawer-user';
    const inicial = (usuario.nome || 'U').charAt(0).toUpperCase();
    box.innerHTML = `
      <div class="drawer-user-avatar">
        ${usuario.foto ? `<img src="${usuario.foto}" alt="Foto de perfil">` : inicial}
      </div>
      <div class="drawer-user-info">
        <strong>${usuario.nomeSocial || usuario.nome}</strong>
        <small>Conta ativa</small>
      </div>
    `;
    authBox.parentElement.insertBefore(box, authBox);
  } else {
    authBox.style.display = '';
  }
}

// Abrir cadastro pelos botões do drawer
const btnDrawerCadastrar = document.getElementById('btn-drawer-cadastrar');
if (btnDrawerCadastrar) {
  btnDrawerCadastrar.addEventListener('click', () => {
    fecharDrawer();
    abrirCadastro();
  });
}

// Botão "Já tem uma conta? Entrar" na tela de cadastro -> abre modal de login
const btnIrLogin = document.getElementById('btn-ir-login');
if (btnIrLogin) {
  btnIrLogin.addEventListener('click', () => {
    abrirModalLogin();
  });
}

// Preview e validação da foto de perfil (até 3MB)
const profileFile = document.getElementById('profile-file');
const profilePreview = document.getElementById('profile-preview');
let fotoBase64 = '';

if (profileFile && profilePreview) {
  profileFile.addEventListener('change', () => {
    const file = profileFile.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      mostrarToast('Escolha um arquivo de imagem.');
      profileFile.value = '';
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      mostrarToast('A imagem deve ter no máximo 3 MB.');
      profileFile.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      fotoBase64 = ev.target.result;
      profilePreview.innerHTML = `<img src="${fotoBase64}" alt="Foto de perfil">`;
    };
    reader.readAsDataURL(file);
  });
}

// Mostrar / esconder senha
document.querySelectorAll('.btn-eye').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });
});

// Máscara simples de CPF
const cadCpf = document.getElementById('cad-cpf');
if (cadCpf) {
  cadCpf.addEventListener('input', () => {
    let v = cadCpf.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    cadCpf.value = v;
  });
}

// Preenchimento automático do endereço pelo CEP (ViaCEP)
const cadCep = document.getElementById('cad-cep');
if (cadCep) {
  cadCep.addEventListener('input', () => {
    let v = cadCep.value.replace(/\D/g, '').slice(0, 8);
    v = v.replace(/(\d{5})(\d)/, '$1-$2');
    cadCep.value = v;

    if (v.replace(/\D/g, '').length === 8) {
      const cepLimpo = v.replace(/\D/g, '');
      fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(r => r.json())
        .then(data => {
          if (data.erro) return;
          document.getElementById('cad-rua').value = data.logradouro || '';
          document.getElementById('cad-bairro').value = data.bairro || '';
          document.getElementById('cad-cidade').value = data.localidade || '';
          document.getElementById('cad-estado').value = data.uf || '';
        })
        .catch(() => {});
    }
  });
}

// Envio do formulário de cadastro
const cadastroForm = document.getElementById('cadastro-form');
if (cadastroForm) {
  cadastroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('cad-nome').value.trim();
    const nomeSocial = document.getElementById('cad-nome-social').value.trim();
    const cpf = document.getElementById('cad-cpf').value.trim();
    const nascimento = document.getElementById('cad-nascimento').value;
    const email = document.getElementById('cad-email').value.trim();
    const telefone = document.getElementById('cad-telefone').value.trim();
    const senha = document.getElementById('cad-senha').value;
    const senha2 = document.getElementById('cad-senha2').value;

    if (!nome) return mostrarToast('Informe seu nome completo.');
    if (!cpf) return mostrarToast('Informe seu CPF.');
    if (!nascimento) return mostrarToast('Informe sua data de nascimento.');
    if (!email) return mostrarToast('Informe seu e-mail.');
    if (!telefone) return mostrarToast('Informe seu telefone.');
    if (senha.length < 5 || senha.length > 20) return mostrarToast('A senha deve ter entre 5 e 20 caracteres.');
    if (senha !== senha2) return mostrarToast('As senhas não coincidem.');

    const usuario = {
      nome, nomeSocial, cpf, nascimento, email, telefone,
      senha,
      foto: fotoBase64,
      criadoEm: new Date().toISOString()
    };

    salvarUsuarioLocal(usuario);
    atualizarDrawerUsuario();

    mostrarToast(`Conta criada com sucesso, ${nomeSocial || nome}!`);
    cadastroForm.reset();
    fotoBase64 = '';
    if (profilePreview) {
      profilePreview.innerHTML = `
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>`;
    }
    abrirCampanhaTV();
  });
}

// Atualiza o drawer ao carregar a página
atualizarDrawerUsuario();

// ================= MODAL DE LOGIN =================
const modalLogin = document.getElementById('modal-login');
const btnDrawerEntrar = document.getElementById('btn-drawer-entrar');
const btnCloseLogin = document.getElementById('btn-close-login');
const loginForm = document.getElementById('login-form');
const btnEsqueciSenha = document.getElementById('btn-esqueci-senha');
const btnLoginCriarConta = document.getElementById('btn-login-criar-conta');

function abrirModalLogin() {
  modalLogin.classList.add('open');
  modalLogin.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
function fecharModalLogin() {
  modalLogin.classList.remove('open');
  modalLogin.setAttribute('aria-hidden', 'true');
  // Só remove modal-open se o modal Pix não estiver aberto
  if (!modalPix || !modalPix.classList.contains('open')) {
    document.body.classList.remove('modal-open');
  }
}

if (btnDrawerEntrar) {
  btnDrawerEntrar.addEventListener('click', () => {
    fecharDrawer();
    abrirModalLogin();
  });
}
if (btnCloseLogin) btnCloseLogin.addEventListener('click', fecharModalLogin);
if (modalLogin) {
  modalLogin.addEventListener('click', e => {
    if (e.target === modalLogin) fecharModalLogin();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalLogin && modalLogin.classList.contains('open')) fecharModalLogin();
});

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const tel = document.getElementById('login-telefone').value.trim();
    const senha = document.getElementById('login-senha').value;

    if (!tel) return mostrarToast('Informe seu telefone.');
    if (!senha) return mostrarToast('Informe sua senha.');

    const salvo = obterUsuarioLocal();
    if (salvo) {
      const telSalvo = (salvo.telefone || '').replace(/\D/g, '');
      const telDigitado = tel.replace(/\D/g, '');
      if (telSalvo === telDigitado && salvo.senha === senha) {
        mostrarToast(`Bem-vindo de volta, ${salvo.nomeSocial || salvo.nome}!`);
        fecharModalLogin();
        atualizarDrawerUsuario();
        return;
      } else {
        return mostrarToast('Telefone ou senha incorretos.');
      }
    }

    mostrarToast('Login simulado com sucesso.');
    fecharModalLogin();
  });
}

if (btnEsqueciSenha) {
  btnEsqueciSenha.addEventListener('click', () => {
    fecharModalLogin();
    abrirRecuperar();
  });
}

if (btnLoginCriarConta) {
  btnLoginCriarConta.addEventListener('click', () => {
    fecharModalLogin();
    abrirCadastro();
  });
}

// ================= RECUPERAÇÃO DE SENHA =================
const recuperarForm = document.getElementById('recuperar-form');
if (recuperarForm) {
  recuperarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const contato = document.getElementById('rec-contato').value.trim();
    if (!contato) return mostrarToast('Informe seu telefone ou e-mail.');
    mostrarToast('Se os dados estiverem corretos, enviaremos um link de redefinição para o contato informado.');
    recuperarForm.reset();
  });
}

const btnRecuperarSuporte = document.getElementById('btn-recuperar-suporte');
if (btnRecuperarSuporte) {
  btnRecuperarSuporte.addEventListener('click', () => {
    abrirSuporte();
  });
}

// ================= CAMPANHAS CONCLUÍDAS =================
// Datas em 2026, no máximo 2 por mês, bem distribuídas.
// Ordem decrescente (mais recentes primeiro).
const concluidasPagina1 = [
  { nome: 'Geladeira Frost Free 375L', desc: 'Geladeira Frost Free ou R$ 4.200', data: '28/12/2026', img: 'images/up1.png' },
  { nome: 'Fogão 5 Bocas Inox', desc: 'Fogão 5 Bocas ou R$ 2.800', data: '14/12/2026', img: 'images/up2.png' },
  { nome: 'Máquina de Lavar 13kg', desc: 'Lava e Seca 13kg ou R$ 3.500', data: '23/11/2026', img: 'images/up3.png' },
  { nome: 'Honda Titan 160 2026', desc: 'Titan 160 2026 ou R$ 18.000', data: '09/11/2026', img: 'images/up4.png' },
  { nome: 'Honda Sahara 300', desc: 'Sahara 300 ou R$ 26.000', data: '19/10/2026', img: 'images/up5.png' },
  { nome: 'Micro-ondas 32L Inox', desc: 'Micro-ondas 32L ou R$ 1.200', data: '21/09/2026', img: 'images/up6.png' },
  { nome: 'Ar-condicionado Split 12.000', desc: 'Split 12.000 BTUs ou R$ 2.900', data: '07/09/2026', img: 'images/up7.png' },
  { nome: 'Smart TV 65" QLED', desc: 'Smart TV 65" ou R$ 6.500', data: '17/08/2026', img: 'images/up8.png' },
  { nome: 'Notebook Core i7 16GB', desc: 'Notebook i7 ou R$ 7.800', data: '03/08/2026', img: 'images/up9.png' }
];

const concluidasPagina2 = [
  { nome: 'Air Fryer 5L Digital', desc: 'Air Fryer 5L ou R$ 600', data: '20/07/2026', img: 'images/up10.png' },
  { nome: 'Robô Aspirador Wi-Fi', desc: 'Robô Aspirador ou R$ 1.900', data: '06/07/2026', img: 'images/up11.png' },
  { nome: 'Cafeteira Expresso', desc: 'Cafeteira Expresso ou R$ 1.100', data: '15/06/2026', img: 'images/up12.png' },
  { nome: 'Console PlayStation 5', desc: 'PS5 ou R$ 4.500', data: '01/06/2026', img: 'images/up13.png' },
  { nome: 'iPhone 16 128GB', desc: 'iPhone 16 ou R$ 7.200', data: '18/05/2026', img: 'images/up14.png' },
  { nome: 'Bicicleta MTB Aro 29', desc: 'Bicicleta MTB ou R$ 2.400', data: '04/05/2026', img: 'images/up15.png' },
  { nome: 'Kit Painel Solar Residencial', desc: 'Painel Solar ou R$ 9.500', data: '13/04/2026', img: 'images/up16.png' }
];

let paginaConcluidos = 1;
let buscaConcluidos = '';

function renderConcluidos() {
  const list = document.getElementById('concluidos-list');
  const pag = document.getElementById('concluidos-pagination');
  if (!list || !pag) return;

  list.innerHTML = '';
  pag.innerHTML = '';

  let dados = paginaConcluidos === 1 ? concluidasPagina1 : concluidasPagina2;
  if (buscaConcluidos) {
    const q = buscaConcluidos.toLowerCase();
    dados = dados.filter(item =>
      item.nome.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    );
  }

  dados.forEach(item => {
    const card = document.createElement('article');
    card.className = 'campanha-card';
    card.innerHTML = `
      <div class="campanha-thumb${item.img ? '' : ' empty'}">
        ${item.img ? `<img src="${item.img}" alt="${item.nome}" onerror="this.style.display='none'; this.parentElement.classList.add('empty');">` : ''}
      </div>
      <div class="campanha-body">
        <h3>${item.nome}</h3>
        <p>${item.desc}</p>
        <div class="campanha-footer">
          <span class="campanha-date-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            ${item.data}
          </span>
        </div>
      </div>
    `;
    list.appendChild(card);
  });

  const totalPaginas = 2;
  const prev = document.createElement('button');
  prev.className = 'page-btn arrow-prev';
  prev.innerHTML = '‹';
  prev.disabled = paginaConcluidos === 1;
  prev.addEventListener('click', () => irParaConcluidos(paginaConcluidos - 1));
  pag.appendChild(prev);

  const next = document.createElement('button');
  next.className = 'page-btn arrow-next';
  next.innerHTML = '›';
  next.disabled = paginaConcluidos === totalPaginas;
  next.addEventListener('click', () => irParaConcluidos(paginaConcluidos + 1));
  pag.appendChild(next);
}

function irParaConcluidos(p) {
  if (p < 1 || p > 2) return;
  paginaConcluidos = p;
  renderConcluidos();
}

const btnConcluidosHome = document.getElementById('btn-concluidos-home');
if (btnConcluidosHome) {
  btnConcluidosHome.addEventListener('click', () => {
    buscaConcluidos = '';
    paginaConcluidos = 1;
    renderConcluidos();
  });
}

const btnConcluidosSearch = document.getElementById('btn-concluidos-search');
if (btnConcluidosSearch) {
  btnConcluidosSearch.addEventListener('click', () => {
    const q = prompt('Buscar campanha concluída por nome ou descrição:');
    if (q === null) return;
    buscaConcluidos = q.trim();
    paginaConcluidos = 1;
    renderConcluidos();
  });
}

renderConcluidos();

// ================= GANHADORES =================
// Imagens: images/up1.png (geladeira / Carlos Eduardo), up2.png, ...
// Datas em 2026, no máximo 2 por mês, bem distribuídas.
const ganhadoresPagina1 = [
  { ganhador: 'Carlos Eduardo Silva', campanha: 'Geladeira Frost Free 375L', numero: '0.487', data: '28/12/2026', img: 'images/up1.png' },
  { ganhador: 'Fernanda Oliveira', campanha: 'Fogão 5 Bocas Inox', numero: '2.314', data: '14/12/2026', img: 'images/up2.png' },
  { ganhador: 'Ricardo Almeida', campanha: 'Máquina de Lavar 13kg', numero: '3.902', data: '23/11/2026', img: 'images/up3.png' },
  { ganhador: 'Juliana Costa', campanha: 'Honda Titan 160 2026', numero: '1.245', data: '09/11/2026', img: 'images/up4.png' },
  { ganhador: 'Marcos Vinícius Rocha', campanha: 'Honda Sahara 300', numero: '4.008', data: '19/10/2026', img: 'images/up5.png' },
  { ganhador: 'Bruno Henrique Souza', campanha: 'Micro-ondas 32L Inox', numero: '0.112', data: '21/09/2026', img: 'images/up6.png' },
  { ganhador: 'Camila Ferreira', campanha: 'Ar-condicionado Split 12.000', numero: '3.540', data: '07/09/2026', img: 'images/up7.png' },
  { ganhador: 'Diego Santos', campanha: 'Smart TV 65" QLED', numero: '4.892', data: '17/08/2026', img: 'images/up8.png' },
  { ganhador: 'Renata Lopes', campanha: 'Notebook Core i7 16GB', numero: '1.903', data: '03/08/2026', img: 'images/up9.png' }
];

const ganhadoresPagina2 = [
  { ganhador: 'Thiago Martins', campanha: 'Air Fryer 5L Digital', numero: '2.105', data: '20/07/2026', img: 'images/up10.png' },
  { ganhador: 'Aline Barbosa', campanha: 'Robô Aspirador Wi-Fi', numero: '3.421', data: '06/07/2026', img: 'images/up11.png' },
  { ganhador: 'Rodrigo Pereira', campanha: 'Cafeteira Expresso', numero: '0.777', data: '15/06/2026', img: 'images/up12.png' },
  { ganhador: 'Vanessa Gomes', campanha: 'Console PlayStation 5', numero: '4.210', data: '01/06/2026', img: 'images/up13.png' },
  { ganhador: 'Felipe Araújo', campanha: 'iPhone 16 128GB', numero: '1.345', data: '18/05/2026', img: 'images/up14.png' },
  { ganhador: 'Larissa Cardoso', campanha: 'Bicicleta MTB Aro 29', numero: '2.890', data: '04/05/2026', img: 'images/up15.png' },
  { ganhador: 'Gustavo Nogueira', campanha: 'Kit Painel Solar Residencial', numero: '3.998', data: '13/04/2026', img: 'images/up16.png' }
];

let paginaGanhadores = 1;
let buscaGanhadores = '';

function renderGanhadores() {
  const list = document.getElementById('ganhadores-list');
  const pag = document.getElementById('ganhadores-pagination');
  if (!list || !pag) return;

  list.innerHTML = '';
  pag.innerHTML = '';

  let dados = paginaGanhadores === 1 ? ganhadoresPagina1 : ganhadoresPagina2;
  if (buscaGanhadores) {
    const q = buscaGanhadores.toLowerCase();
    dados = dados.filter(item =>
      item.ganhador.toLowerCase().includes(q) ||
      item.campanha.toLowerCase().includes(q)
    );
  }

  dados.forEach(item => {
    const card = document.createElement('article');
    card.className = 'ganhador-card';
    card.innerHTML = `
      <div class="ganhador-thumb${item.img ? '' : ' empty'}">
        ${item.img ? `<img src="${item.img}" alt="${item.campanha}" onerror="this.style.display='none'; this.parentElement.classList.add('empty');">` : ''}
      </div>
      <div class="ganhador-body">
        <h3>${item.ganhador}</h3>
        <p class="ganhador-campanha">${item.campanha}</p>
        <div class="ganhador-meta">
          <span><strong>Número premiado:</strong> ${item.numero}</span>
          <span><strong>Data da premiação:</strong> ${item.data}</span>
        </div>
      </div>
      <span class="ganhador-badge">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
          <path d="M4 22h16"/>
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>
        </svg>
        Prêmio principal
      </span>
    `;
    list.appendChild(card);
  });

  // Paginação idêntica à de Concluídos: apenas setas ‹ e ›, sem números
  const totalPaginas = 2;

  const prev = document.createElement('button');
  prev.className = 'page-btn arrow-prev';
  prev.innerHTML = '‹';
  prev.disabled = paginaGanhadores === 1;
  prev.addEventListener('click', () => irParaGanhadores(paginaGanhadores - 1));
  pag.appendChild(prev);

  const next = document.createElement('button');
  next.className = 'page-btn arrow-next';
  next.innerHTML = '›';
  next.disabled = paginaGanhadores === totalPaginas;
  next.addEventListener('click', () => irParaGanhadores(paginaGanhadores + 1));
  pag.appendChild(next);
}

function irParaGanhadores(p) {
  if (p < 1 || p > 2) return;

  // Preserva a posição de rolagem para não "pular" para o topo ao trocar de página
  const scrollY = window.scrollY || document.documentElement.scrollTop;

  paginaGanhadores = p;
  renderGanhadores();

  // Restaura a rolagem logo após a re-renderização
  requestAnimationFrame(() => {
    window.scrollTo(0, scrollY);
  });
}

// Ferramentas (home + busca) da tela de ganhadores
const btnGanhadoresHome = document.getElementById('btn-ganhadores-home');
if (btnGanhadoresHome) {
  btnGanhadoresHome.addEventListener('click', () => {
    buscaGanhadores = '';
    paginaGanhadores = 1;
    renderGanhadores();
  });
}

const btnGanhadoresSearch = document.getElementById('btn-ganhadores-search');
const ganhadoresSearchBox = document.getElementById('ganhadores-search');
const inputSearchGanhador = document.getElementById('input-search-ganhador');
const btnGoSearchGanhador = document.getElementById('btn-go-search-ganhador');

if (btnGanhadoresSearch && ganhadoresSearchBox) {
  btnGanhadoresSearch.addEventListener('click', () => {
    ganhadoresSearchBox.classList.toggle('open');
    if (ganhadoresSearchBox.classList.contains('open') && inputSearchGanhador) {
      inputSearchGanhador.focus();
    }
  });
}

if (btnGoSearchGanhador && inputSearchGanhador) {
  const buscarGanhador = () => {
    buscaGanhadores = inputSearchGanhador.value.trim();
    paginaGanhadores = 1;
    renderGanhadores();
    ganhadoresSearchBox.classList.remove('open');
    inputSearchGanhador.value = '';
  };

  btnGoSearchGanhador.addEventListener('click', buscarGanhador);
  inputSearchGanhador.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      buscarGanhador();
    }
  });
}

renderGanhadores();

// ================= MODAL PIX =================
const CHAVE_PIX = '70a43b8d-9000-43e2-9d66-a64d1acda177';
const PIX_TIMER_KEY = 'raffle7_pix_expira';
const PIX_DURACAO_MS = 24 * 60 * 60 * 1000; // 24 horas

const modalPix = document.getElementById('modal-pix');
const btnProsseguir = document.getElementById('btn-prosseguir');
const pixValor = document.getElementById('pix-valor');
const pixCopiaCola = document.getElementById('pix-copia-cola');
const pixTimer = document.getElementById('pix-timer');
const pixTimerLine = pixTimer ? pixTimer.closest('.pix-timer-line') : null;
const btnClosePix = document.getElementById('btn-close-pix');

let pixInterval = null;

// Calcula o alvo de expiração (persistente em localStorage)
function obterAlvoExpiracao() {
  try {
    const salvo = localStorage.getItem(PIX_TIMER_KEY);
    if (salvo && !isNaN(Number(salvo))) {
      const t = Number(salvo);
      if (t > Date.now()) return t; // ainda válido
    }
  } catch (_) {}
  const novo = Date.now() + PIX_DURACAO_MS;
  try { localStorage.setItem(PIX_TIMER_KEY, String(novo)); } catch (_) {}
  return novo;
}

function formatarTempo(ms) {
  if (ms <= 0) return 'Expirado';
  const totalSeg = Math.floor(ms / 1000);
  const horas = Math.floor(totalSeg / 3600);
  const min = Math.floor((totalSeg % 3600) / 60);
  const seg = totalSeg % 60;
  return `${String(horas).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`;
}

function atualizarTimerPix() {
  if (!pixTimer) return;
  const alvo = obterAlvoExpiracao();
  const diff = alvo - Date.now();
  const label = pixTimerLine ? pixTimerLine.querySelector('.pix-timer-label') : null;

  // Limpa classes no elemento pai (.pix-timer-line)
  if (pixTimerLine) {
    pixTimerLine.classList.remove('warn', 'expired');
  }

  if (diff <= 0) {
    if (pixTimerLine) pixTimerLine.classList.add('expired');
    pixTimer.textContent = 'Expirado';
    if (label) label.textContent = 'Pix expirado';
    if (pixInterval) {
      clearInterval(pixInterval);
      pixInterval = null;
    }
    return;
  }

  // Faltando menos de 1h → laranja
  if (diff < 60 * 60 * 1000 && pixTimerLine) {
    pixTimerLine.classList.add('warn');
  }

  if (label) label.textContent = 'expira em:';
  pixTimer.textContent = formatarTempo(diff);
}

function abrirModalPix() {
  modalPix.classList.add('open');
  modalPix.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  // Preenche o copia-e-cola com a chave
  if (pixCopiaCola) {
    pixCopiaCola.textContent = CHAVE_PIX;
  }

  // Timer
  atualizarTimerPix();
  if (pixInterval) clearInterval(pixInterval);
  pixInterval = setInterval(atualizarTimerPix, 1000);
}

function fecharModalPix() {
  modalPix.classList.remove('open');
  modalPix.setAttribute('aria-hidden', 'true');
  // Só remove modal-open se o modal de login não estiver aberto
  if (!modalLogin || !modalLogin.classList.contains('open')) {
    document.body.classList.remove('modal-open');
  }
  // Para o timer
  if (pixInterval) {
    clearInterval(pixInterval);
    pixInterval = null;
  }
}

if (btnProsseguir) {
  btnProsseguir.addEventListener('click', () => {
    if (selecionados.length === 0) {
      mostrarToast('Selecione pelo menos uma cota para prosseguir.');
      return;
    }
    const total = selecionados.length * VALOR_NUMERO;
    if (pixValor) {
      pixValor.textContent = total.toLocaleString('pt-BR', {
        style: 'currency', currency: 'BRL'
      });
    }
    abrirModalPix();
  });
}

if (modalPix) {
  modalPix.addEventListener('click', e => {
    if (e.target === modalPix) fecharModalPix();
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalPix && modalPix.classList.contains('open')) fecharModalPix();
});

if (btnClosePix) {
  btnClosePix.addEventListener('click', fecharModalPix);
}

const btnCopyPix = document.getElementById('btn-copy-pix');
if (btnCopyPix) {
  btnCopyPix.addEventListener('click', () => {
    navigator.clipboard.writeText(CHAVE_PIX).then(() => {
      btnCopyPix.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>`;
      btnCopyPix.style.color = '#22c55e';
      btnCopyPix.style.borderColor = '#22c55e';
      setTimeout(() => {
        btnCopyPix.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>`;
        btnCopyPix.style.color = '';
        btnCopyPix.style.borderColor = '';
      }, 1800);
    });
  });
}

// ================= COMUNIDADE =================
const modalCommunity = document.getElementById('modal-community');
const btnCommunity = document.getElementById('btn-community');
const btnCloseCommunity = document.getElementById('btn-close-community');
const btnGoNumbers = document.getElementById('btn-go-numbers');
const communityLabel = document.getElementById('community-label');

function atualizarEstadoComunidade() {
  if (!btnCommunity) return;
  btnCommunity.classList.add('locked');
  btnCommunity.classList.remove('unlocked');
  if (communityLabel) communityLabel.textContent = 'Acessar comunidade';
}
atualizarEstadoComunidade();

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
  abrirCampanhaTV();
  document.getElementById('numeros').scrollIntoView({ behavior: 'smooth' });
});