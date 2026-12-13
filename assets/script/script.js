document.querySelectorAll('.hero .icons .icon, .logo-lf a, .controle-animado').forEach(link => {
  link.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' && event.isPrimary) link.classList.add('is-pressed');
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(evento => {
    link.addEventListener(evento, () => link.classList.remove('is-pressed'));
  });
});

const observarControles = new IntersectionObserver((entradas, observador) => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    entrada.target.classList.add('is-visible');
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.25 });
document.querySelectorAll('.footer, .carrossel-controles, .botao-enviar').forEach(controle => {
  observarControles.observe(controle);
});

const projetos = [...document.querySelectorAll('.imagens .item')];
const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)');
let indice = 0;
let animacoes = [];

function cancelarAnimacoes() {
  animacoes.forEach(animacao => animacao.cancel());
  animacoes = [];
}

function trocarProjeto(direcao) {
  const anterior = projetos[indice];
  indice = (indice + direcao + projetos.length) % projetos.length;
  const seguinte = projetos[indice];
  const { opacity, transform } = getComputedStyle(anterior);
  const inicioSaida = { opacity, transform, visibility: "visible" };

  cancelarAnimacoes();
  anterior.inert = true;
  seguinte.inert = false;

  if (reduzirMovimento.matches) return;

  animacoes = [
    anterior.animate([
      inicioSaida,
      { opacity: 0, transform: "translateX(" + (-12 * direcao) + "%)", visibility: "visible" }
    ], { duration: 210, easing: "ease-out" }),
    seguinte.animate([
      { opacity: 0, transform: "translateX(" + (12 * direcao) + "%)" },
      { opacity: 1, transform: "translateX(0)" }
    ], { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
  ];
}

function slideEsquerda() { trocarProjeto(-1); }
function slideDireita() { trocarProjeto(1); }
reduzirMovimento.addEventListener("change", cancelarAnimacoes);

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function alternarMenu(aberto) {
  mobileMenu.hidden = !aberto;
  menuToggle.setAttribute('aria-expanded', String(aberto));
}

menuToggle.addEventListener('click', () => alternarMenu(mobileMenu.hidden));
mobileMenu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link) {
    const secao = document.getElementById(link.hash.slice(1));
    secao.setAttribute('tabindex', '-1');
    secao.focus({ preventScroll: true });
    alternarMenu(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    alternarMenu(false);
    menuToggle.focus();
  }
});
matchMedia('(max-width: 50rem)').addEventListener('change', () => alternarMenu(false));

// ---------- FORMULÁRIO DE CONTATO ----------

// Valida o formulário no envio
document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  // Pega os valores dos campos e remove espaços extras
  const nome = document.querySelector('.nome input').value.trim();
  const email = document.querySelector('.email input').value.trim();
  const mensagem = document.querySelector('.mensagem textarea').value.trim();

  // Validação: todos os campos precisam estar preenchidos
  if (nome === '' || email === '' || mensagem === '') {
    alert('Por favor, preencha todos os campos!');
    return;
  }

  // Validação do e-mail com expressão regular
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Por favor, insira um e-mail válido!');
    return;
  }

  // Caso passe todas as validações
  alert('Mensagem enviada com sucesso!');
});
 
document.getElementById('copiar-email').addEventListener('click', function(event) {
    event.preventDefault(); // Evita abrir o mailto
    const email = this.getAttribute('data-email');

    navigator.clipboard.writeText(email)
      .then(() => alert('E-mail copiado para a área de transferência!'))
      .catch(() => alert('Erro ao copiar o e-mail.'));
});