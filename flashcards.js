/* =============================================
   Academia 360 — Flashcards Feature
   File: js/flashcards.js
   ============================================= */

let allCards = [
  { cat: 'Research Basics',  q: 'What is a Literature Review?',            a: 'A literature review is a comprehensive survey of existing research and publications related to a specific topic, used to identify gaps, trends, and context for new research.' },
  { cat: 'Research Basics',  q: 'What is a Research Gap?',                 a: 'A research gap is an area or question that has not been adequately addressed by existing studies, providing justification for new research.' },
  { cat: 'Methodology',      q: 'What is the difference between qualitative and quantitative research?', a: 'Quantitative research uses numerical data and statistical analysis; qualitative research explores experiences and meanings through non-numerical data like interviews and observations.' },
  { cat: 'Methodology',      q: 'What is a Research Hypothesis?',          a: 'A research hypothesis is a testable, specific prediction about the expected relationship between variables in a study.' },
  { cat: 'Writing',          q: 'What is an Abstract in a research paper?', a: 'An abstract is a concise summary (usually 150–250 words) of the research paper\'s purpose, methodology, findings, and conclusions.' },
  { cat: 'Research Basics',  q: 'What is Plagiarism in academic research?', a: 'Plagiarism is presenting someone else\'s work, ideas, or words as your own without proper attribution. It is a serious academic offense.' },
];

let filteredCards = [...allCards];
let currentCard   = 0;
let revealed      = false;

function renderCard() {
  const card = filteredCards[currentCard];
  if (!card) return;
  revealed = false;
  document.getElementById('fc-cat-label').textContent    = card.cat;
  document.getElementById('fc-q-text').textContent       = card.q;
  document.getElementById('fc-a-text').textContent       = card.a;
  document.getElementById('fc-a-text').style.display     = 'none';
  document.getElementById('fc-side-label').textContent   = 'Question';
  document.getElementById('fc-reveal-hint').style.display = 'block';
  document.getElementById('fc-counter').textContent      = `${currentCard + 1} / ${filteredCards.length}`;
}

function revealAnswer() {
  if (!revealed) {
    document.getElementById('fc-a-text').style.display    = 'block';
    document.getElementById('fc-side-label').textContent  = 'Answer';
    document.getElementById('fc-reveal-hint').style.display = 'none';
    revealed = true;
  }
}

function nextCard() {
  currentCard = (currentCard + 1) % filteredCards.length;
  renderCard();
}

function prevCard() {
  currentCard = (currentCard - 1 + filteredCards.length) % filteredCards.length;
  renderCard();
}

function filterCards() {
  const val = document.getElementById('fc-filter').value;
  filteredCards = (val === 'all') ? [...allCards] : allCards.filter(c => c.cat === val);
  currentCard = 0;
  document.getElementById('fc-count').textContent = `${filteredCards.length} cards`;
  renderCard();
}

function updateFilterOptions() {
  const cats = [...new Set(allCards.map(c => c.cat))];
  const sel  = document.getElementById('fc-filter');
  sel.innerHTML = '<option value="all">All Categories</option>';
  cats.forEach(c => {
    const o = document.createElement('option');
    o.value = c; o.textContent = c;
    sel.appendChild(o);
  });
}

function toggleCreateForm() {
  const form = document.getElementById('create-fc-form');
  form.classList.toggle('active');
  if (form.classList.contains('active')) {
    document.getElementById('fc-new-cat').value = '';
    document.getElementById('fc-new-q').value   = '';
    document.getElementById('fc-new-a').value   = '';
  }
}

function saveFlashcard() {
  const cat = document.getElementById('fc-new-cat').value.trim();
  const q   = document.getElementById('fc-new-q').value.trim();
  const a   = document.getElementById('fc-new-a').value.trim();
  if (!cat || !q || !a) { alert('Please fill in all fields.'); return; }
  allCards.push({ cat, q, a });
  updateFilterOptions();
  filterCards();
  toggleCreateForm();
}

// Initialise on page load
document.addEventListener('DOMContentLoaded', () => {
  updateFilterOptions();
  filterCards();
});
