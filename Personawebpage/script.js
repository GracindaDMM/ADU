const langSelect = document.getElementById('lang-select');

const translations = {
  pt: {
    pageTitle: "Colaboradora sénior que é cega",
    fullTitle: "Original (Completo)",
    simpleTitle: "Simplificado (Fácil de ler)",
    fullText: `Ilya é cega. Como contabilista-chefe de uma seguradora, utiliza um leitor de ecrã e um smartphone para aceder à internet. O seu leitor de ecrã e as funcionalidades de acessibilidade do telefone fornecem informações sobre as aplicações e o conteúdo do texto em formato de voz. Ao aceder a conteúdos web, o leitor de ecrã lê em voz alta as informações estruturais de uma página, incluindo títulos, cabeçalhos de colunas e de linhas em tabelas, ligações e controlos de formulários, permitindo-lhe navegar pela página, enviar formulários e aceder a informações. Ela ouve e compreende a voz a alta velocidade. Os sites que não estão codificados corretamente e não incluem descrições de texto alternativo nas imagens são inacessíveis e requerem muito tempo para ler o texto do início ao fim da página. Ocasionalmente, vê-se presa em áreas da página, sem conseguir mover-se para outra área. Como membro sénior da sua organização, Ilya ministra formação aos colaboradores utilizando videoconferência, chat, partilha de documentos e slides. A sua equipa avaliou muitas ferramentas antes de encontrar uma aplicação com recursos de acessibilidade que atendessem às necessidades de uma equipa com diversas competências.`,
    simpleText: `Ilya é cega. Trabalha como contabilista-chefe em uma seguradora. Utiliza um leitor de ecrã e o seu smartphone para ler textos e navegar na internet. O leitor de ecrã lê as palavras em voz alta e ajuda-a a navegar pelas páginas, preencher formulários e encontrar informações. Alguns sites são difíceis de utilizar porque não têm descrições de imagens ou uma estrutura clara. Isto torna a navegação lenta e confusa para Ilya. Ela ensina os seus colegas de trabalho a utilizar ferramentas como videochamadas, chat e partilha de documentos. Após testar várias aplicações, a sua equipa encontrou uma que é fácil de usar e tem boa acessibilidade para todos.`,
    ttsRead: "Ler tudo em voz alta",
    zoomIn: "Aumentar tamanho do texto",
    zoomOut: "Diminuir tamanho do texto",
    zoomReset: "Repor tamanho do texto",
    readFull: "🔊 Ler completo",
    readSimple: "🔊 Ler simplificado",
    footerProject: "Projeto: Alternativa acessível para um cartão de persona.",
    footerAuthor: "Este projeto foi desenvolvido por Gracinda Marigorta no âmbito da disciplina Acessibilidade e Design Universal do Mestrado em Design e Multimedia.",
    footerContact: "Contacto",
    footerEmail: "Se tiver questões ou sugestões sobre acessibilidade, contacte: accessibility@example.com",
    footerCopyright: "© 2025 Projeto Accessible Persona Card"
  },
  en: {
    pageTitle: "Senior staff member who is blind",
    fullTitle: "Original (Full)",
    simpleTitle: "Simplified (Easy-to-read)",
    fullText: document.getElementById('full-paragraph-en').textContent,
    simpleText: document.getElementById('simple-paragraph-en').textContent,
    ttsRead: "Read all text aloud",
    zoomIn: "Increase text size",
    zoomOut: "Decrease text size",
    zoomReset: "Reset text size",
    readFull: "🔊 Read full",
    readSimple: "🔊 Read simple",
    footerProject: "Project: Accessible alternative for one persona card.",
    footerAuthor: "This project was developed by Gracinda Marigorta as part of the course Accessibility and Universal Design in the Master's program in Design and Multimedia.",
    footerContact: "Contact",
    footerEmail: "If you have questions or suggestions regarding accessibility, please contact: accessibility@example.com",
    footerCopyright: "© 2025 Accessible Persona Card Project"
  }
};

const pageTitle = document.getElementById('persona-title');
const fullParagraph = document.getElementById('full-paragraph-en');
const simpleParagraph = document.getElementById('simple-paragraph-en');

const fullTitleH2 = document.querySelector('#full-text-en h2');
const simpleTitleH2 = document.querySelector('#simple-text-en h2');

const ttsButtons = document.querySelectorAll('.tts-btn');
const zoomInBtn = document.getElementById('zoom-in');
const zoomOutBtn = document.getElementById('zoom-out');
const zoomResetBtn = document.getElementById('zoom-reset');

const footerDivs = document.querySelectorAll('footer > div');
const footerProjectP = footerDivs[0].querySelector('p:nth-child(1)');
const footerAuthorP = footerDivs[0].querySelector('p:nth-child(2)');
const footerContactH3 = footerDivs[1].querySelector('h3');
const footerContactP = footerDivs[1].querySelector('p:nth-child(2)');
const footerCopyrightP = footerDivs[1].querySelector('p:nth-child(3)');

langSelect.addEventListener('change', function() {
  const lang = this.value;
  const t = translations[lang];

  pageTitle.textContent = t.pageTitle;
  fullTitleH2.textContent = t.fullTitle;
  simpleTitleH2.textContent = t.simpleTitle;

  fullParagraph.textContent = t.fullText;
  simpleParagraph.textContent = t.simpleText;

  ttsButtons.forEach(btn => {
    const target = btn.getAttribute('data-read-target');
    if (target.includes('full')) btn.textContent = t.readFull;
    if (target.includes('simple')) btn.textContent = t.readSimple;
  });

  zoomInBtn.setAttribute('aria-label', t.zoomIn);
  zoomResetBtn.setAttribute('aria-label', t.zoomReset);
  zoomOutBtn.setAttribute('aria-label', t.zoomOut);
  document.getElementById('read-all').setAttribute('aria-label', t.ttsRead);
  document.getElementById('read-all').textContent = t.ttsRead;

  footerProjectP.textContent = t.footerProject;
  footerAuthorP.textContent = t.footerAuthor;
  footerContactH3.textContent = t.footerContact;
  footerContactP.textContent = t.footerEmail;
  footerCopyrightP.textContent = t.footerCopyright;
});

// Zoom Controls (Texto Responsivo)
document.addEventListener("DOMContentLoaded", function () {
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const zoomResetBtn = document.getElementById("zoom-reset");
  const personaCard = document.querySelector(".persona-card");
  const personaTitle = document.getElementById("persona-title");
  const fullTitleH2 = document.querySelector("#full-text-en h2");
  const simpleTitleH2 = document.querySelector("#simple-text-en h2");

  // Valores base
  const baseFontSize = 18;
  let currentFontSize = baseFontSize;
  const minFont = 14;
  const maxFont = 26;

  // Aplica zoom e layout responsivo
  function applyFontZoom() {
    // Ajusta tamanho do texto do card
    personaCard.style.fontSize = `${currentFontSize}px`;

    // Ajusta títulos
    personaTitle.style.fontSize = `${currentFontSize + 6}px`; // h1 maior
    fullTitleH2.style.fontSize = `${currentFontSize + 2}px`;
    simpleTitleH2.style.fontSize = `${currentFontSize + 2}px`;

    // Alterna entre 3 colunas e 1 coluna
    if (currentFontSize >= 20 || window.innerWidth <= 900) {
      personaCard.classList.add("single-column");
    } else {
      personaCard.classList.remove("single-column");
    }
  }

  // Botão aumentar
  zoomInBtn.addEventListener("click", () => {
    if (currentFontSize < maxFont) {
      currentFontSize += 1;
      applyFontZoom();
    }
  });

  // Botão diminuir
  zoomOutBtn.addEventListener("click", () => {
    if (currentFontSize > minFont) {
      currentFontSize -= 1;
      applyFontZoom();
    }
  });

  // Botão reset
  zoomResetBtn.addEventListener("click", () => {
    currentFontSize = baseFontSize;
    applyFontZoom();
  });

  applyFontZoom();

  // Ajusta layout
  window.addEventListener("resize", applyFontZoom);
});


// Text-to-Speech com Toggle
let activeButton = null;

function speakText(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel(); // cancela leitura anterior
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langSelect.value === 'pt' ? 'pt-PT' : 'en-GB';
  window.speechSynthesis.speak(utterance);
}

// Função toggle
function toggleSpeak(btn, text) {
  if (activeButton === btn) {
    window.speechSynthesis.cancel();
    activeButton = null;
  } else {
    window.speechSynthesis.cancel();
    speakText(text);
    activeButton = btn;
  }
}

// Botão Read All
document.getElementById('read-all').addEventListener('click', function() {
  const personaCard = document.querySelector(".persona-card");
  const text = personaCard.querySelector("#persona-title").textContent + "\n" +
               personaCard.querySelector("#full-paragraph-en").textContent + "\n" +
               personaCard.querySelector("#simple-paragraph-en").textContent;
  toggleSpeak(this, text);
});

// Botões Read Full / Read Simple
ttsButtons.forEach(btn => {
  const targetId = btn.getAttribute('data-read-target');
  btn.addEventListener('click', function() {
    const text = document.getElementById("persona-title").textContent + "\n" +
                 document.getElementById(targetId).textContent;
    toggleSpeak(this, text);
  });
});