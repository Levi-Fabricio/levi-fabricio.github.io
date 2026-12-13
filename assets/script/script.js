// Obtém o contexto 2D do canvas onde o gráfico será renderizado
const ctx = document.getElementById('graficoNiveis').getContext('2d');

// Cria um gráfico de barras com Chart.js
const grafico = new Chart(ctx, {
  type: 'bar', // Tipo do gráfico: barra
  data: {
    labels: ['HTML5', 'CSS3', 'JavaScript'], // Rótulos do eixo X
    datasets: [{
      label: 'Nível', // Legenda do dataset (não será exibida, pois está oculta abaixo)
      data: [75, 45, 30], // Valores para cada tecnologia
      backgroundColor: ['#FF5722', '#2196F3', '#FFEB3B'], // Cores das barras
      borderRadius: 6, // Arredondamento dos cantos das barras
      barPercentage: 0.6 // Largura relativa das barras
    }]
  },
  options: {
    responsive: true, // Faz o gráfico se ajustar ao tamanho da tela
    plugins: {
      legend: {
        display: false // Oculta a legenda
      },
      title: {
        display: true, // Exibe o título
        text: 'N í v e l', // Texto do título
        color: 'black', // Cor do título
        font: {
          size: 32,
          weight: 'bold' // Fonte em negrito
        },
        padding: {
          top: 10,
          bottom: 30 // Espaçamento acima e abaixo do título
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: 'black' // Cor dos textos no eixo X
        }
      },
      y: {
        beginAtZero: true, // Começa o eixo Y do zero
        max: 100, // Valor máximo do eixo Y
        ticks: {
          color: 'black' // Cor dos números no eixo Y
        }
      }
    }
  }
});

// ---------- SLIDESHOW DE IMAGENS ----------

// Seleciona o container das imagens
const imagens = document.querySelector('.imagens');
let indice = 0; // Índice da imagem atual

// Função para ir para a imagem anterior
function slideEsquerda() {
  indice = (indice - 1 + imagens.children.length) % imagens.children.length;
  imagens.style.transform = `translateX(-${indice * 100}%)`;
}

// Função para ir para a próxima imagem
function slideDireita() {
  indice = (indice + 1) % imagens.children.length;
  imagens.style.transform = `translateX(-${indice * 100}%)`;
}

// ---------- MENU MOBILE RESPONSIVO ----------

// Seleciona os elementos do menu
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');

// Abre o menu mobile
menuToggle.addEventListener('click', () => {
  mobileMenu.style.display = 'flex';
});

// Fecha o menu mobile
closeMenu.addEventListener('click', () => {
  mobileMenu.style.display = 'none';
});

// ---------- AVISO DE RESOLUÇÃO DE TELA ----------

// Função que verifica a largura da tela
function verificarResolucao() {
  const overlay = document.getElementById('resolucao-overlay');

  if (window.innerWidth > 1920) {
    overlay.style.display = 'flex'; // Exibe o aviso se a resolução for muito grande
  } else {
    overlay.style.display = 'none'; // Esconde o aviso em resoluções comuns
  }
}

// Verifica a resolução ao redimensionar ou carregar a página
window.addEventListener('resize', verificarResolucao);
window.addEventListener('load', verificarResolucao);

// ---------- FORMULÁRIO DE CONTATO ----------

// Captura o botão de envio do formulário
document.querySelector('.botao-enviar').addEventListener('click', function (event) {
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