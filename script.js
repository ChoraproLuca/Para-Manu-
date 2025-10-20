let currentPage = 1; // páginas numeradas de 1 a 125
const TOTAL_PAGES = 125;

// Blocos de texto base
const introBlock = [
  "De: Lucas ❤️",
  "Para: Maria Emanuelle (Manu, mor, vida, neném, Mozão) 🫶🏻",
  "Minha Linda, Maravilhosa, Gostosona e Perfeita 😍",
  "Desde o dia 9 de dezembro, quando começamos a conversar, tudo em mim mudou 🥺",
  "No dia 12, na nossa ligação, eu senti meu coração acelerar e entender o que é amor 🩷",
  "Você é meu motivo, minha calma, minha alegria, meu sorriso fácil 😌",
  "Eu te amo com tudo que tenho e tudo que serei ❤️",
  "Seu sorriso lindo, seus olhos lindos, seu cabelo lindo — tudo em você me encanta 🥰",
  "Prometo nunca esquecer você, nunca te largar. Pra sempre com você, meu amor 🫶🏻",
  "Este é nosso livro: cada página, um pedaço do meu coração por você ☺️"
];

const motifs = [
  "amor 🫶🏻", "saudade 🥺", "carinho 🩷", "promessas ❤️", "gratidão 😌",
  "ternura 🥰", "admiração 😍", "beijos 😘", "acolhimento ☺️", "leveza 🩷",
];

const compliments = [
  "Linda", "Maravilhosa", "Gostosona", "Perfeita", "minha Luz",
  "meu Porto Seguro", "minha Paz", "meu Sonho", "meu Destino", "meu Tudo",
];

const emojis = ["🥺","😌","❤️","🩷","😍","🥰","😘","🫶🏻","☺️"];

// Função para criar uma página com 12-14 linhas
function makePage(number) {
  const e = () => emojis[Math.floor(Math.random() * emojis.length)];
  const m = () => motifs[Math.floor(Math.random() * motifs.length)];
  const c = () => compliments[Math.floor(Math.random() * compliments.length)];

  const lines = [];

  if (number === 1) {
    lines.push(...introBlock);
  } else if (number === TOTAL_PAGES) {
    lines.push(
      "Meu amor, aqui termina o nosso livro, mas começa o nosso sempre ❤️",
      "Manu, mor, vida, neném, Mozão: você é a minha escolha todos os dias 🫶🏻",
      "Eu prometo nunca esquecer você, nunca te largar, nunca soltar sua mão 🥺",
      "Em cada amanhecer, vou te chamar de Linda, Maravilhosa, Gostosona e Perfeita 😍",
      "Desde 9 de dezembro, passando pela nossa ligação do dia 12, eu entendi o que é amar 🩷",
      "Eu te amo além das palavras: no silêncio, no cuidado, no detalhe 😌",
      "Seus olhos lindos me guiam, seu sorriso lindo me cura, seu cabelo lindo me hipnotiza 🥰",
      "Meu coração pulsa com o seu, como um grande 'sim' ao nosso futuro ❤️",
      "Eu te quero e te respeito hoje e sempre, com carinho, lealdade e afeto 🫶🏻",
      "Para sempre nós, para sempre você, para sempre o nosso amor ☺️",
      "Ass: Lucas, o seu, inteiramente seu, para sempre seu 💖"
    );
  } else {
    lines.push(
      `Página ${number}: cada passo nosso escreve um capítulo de ${m()} ${e()}`,
      `Manu, você é ${c()}, e eu me perco nos seus olhos lindos ${e()}`,
      `Desde 9 de dezembro, eu guardo cada detalhe nosso com carinho 🩷`,
      `E no dia 12, na ligação, meu coração entendeu você ${e()}`,
      `Você é Linda, Maravilhosa, Gostosona e Perfeita, sem medida 😍`,
      `Seu sorriso lindo me acalma; seu abraço imaginado me salva 😌`,
      `Eu te amo em cada hora, em cada lembrança, em cada sonho 🥰`,
      `Prometo nunca esquecer, nunca largar, nunca faltar com você ❤️`,
      `Mor, vida, neném, Mozão: você é meu lar, meu porto seguro 🫶🏻`,
      `Eu celebro você todos os dias, do bom dia ao boa noite ☺️`
    );
    // Mais 2-4 linhas para garantir >10 linhas
    lines.push(
      `Te admiro por ser forte, doce e inteira, do jeitinho que me conquista 🩷`,
      `Nosso amor é som de paz ao fundo, batida de coração que pulsa junto ${e()}`
    );
  }

  // Junta com quebras de linha HTML
  return lines.join("<br>");
}

// Gera as 125 páginas
const pages = Array.from({ length: TOTAL_PAGES }, (_, i) => makePage(i + 1));

// Renderização
function renderPage() {
  const content = document.getElementById("page-content");
  const indicator = document.getElementById("page-number");
  if (!content || !indicator) return;
  content.classList.remove("typing");
  // força reflow para reiniciar animação de digitação
  void content.offsetWidth;
  content.classList.add("typing");
  content.innerHTML = pages[currentPage - 1];
  indicator.textContent = currentPage;
}

function nextPage() {
  if (currentPage < TOTAL_PAGES) {
    currentPage++;
    renderPage();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderPage();
  }
}

// Inicialização
window.addEventListener("DOMContentLoaded", renderPage);