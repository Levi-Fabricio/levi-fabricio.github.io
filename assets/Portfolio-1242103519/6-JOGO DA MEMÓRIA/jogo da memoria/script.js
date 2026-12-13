const imagens = [
  '1998904.png',
  'red-and-white-christmas-candy-cane-illustration-png.webp',
  '5965282.png',
  '6347547.png',
  '9f4fb6c71e1ad36d551ab6526eab362b-comida-de-cupcake-de-doces.webp',
  'a2d00a0cb69cac9d41dda85f431f65f9-mouthwatering-chocolate-candy-filled-with-caramel.webp',
  'cherry-cake-slice-sweet-dessert-9e933c.webp',
  'comida-doces-2.webp.webp',
];

const assetsPath = './assets/';
let board = document.getElementById('gameBoard');
let flippedCards = [];
let lockBoard = false;

function createBoard() {
  board.innerHTML = '';
  let cards = [...imagens, ...imagens];
  cards.sort(() => Math.random() - 0.5);

  cards.forEach((src) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.image = src;

    const img = document.createElement('img');
    img.src = assetsPath + src;

    card.appendChild(img);
    card.addEventListener('click', () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const isMatch = card1.dataset.image === card2.dataset.image;

  if (isMatch) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    flippedCards = [];

    // Verifica se terminou o jogo
    const allMatched = document.querySelectorAll('.card.matched').length === imagens.length * 2;
    if (allMatched) {
      setTimeout(() => {
        alert('Parabéns! Você completou o jogo!');
        createBoard(); // reinicia o jogo
      }, 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
      lockBoard = false;
    }, 1000);
  }
}

createBoard();
