// ===== NOTES =====
let notes = load("notes", SAMPLE_NOTES);
if (notes.length === 0) notes.push({ title: "", text: "" });
let currentNote = 0;

function showNoteList() {
  let html = "";
  for (let i = 0; i < notes.length; i++) {
    html += `<li class="item ${i === currentNote ? "sel" : ""}" onclick="openNote(${i})"><span>${safe(notes[i].title || "Untitled")}</span></li>`;
  }
  document.getElementById("noteList").innerHTML = html;
}

function openNote(i) {
  currentNote = i;
  document.getElementById("noteTitle").value = notes[i].title;
  document.getElementById("noteText").value = notes[i].text;
  showNoteList();
}

function saveNote() {                        // runs every time you type
  notes[currentNote].title = document.getElementById("noteTitle").value;
  notes[currentNote].text = document.getElementById("noteText").value;
  save("notes", notes);
  showNoteList();
}

function newNote() {
  notes.unshift({ title: "", text: "" });
  save("notes", notes);
  openNote(0);
  document.getElementById("noteTitle").focus();
}

function deleteNote() {
  notes.splice(currentNote, 1);
  if (notes.length === 0) notes.push({ title: "", text: "" });
  save("notes", notes);
  openNote(0);
}

// ===== FLASHCARDS =====
let cards = load("cards", SAMPLE_CARDS);
let cardIndex = 0;
let showingAnswer = false;

function showCard() {
  const box = document.getElementById("card");
  if (cards.length === 0) {
    box.textContent = "No cards yet. Add one above.";
    box.className = "flashcard";
    document.getElementById("cardCount").textContent = "0 / 0";
    return;
  }
  const card = cards[cardIndex];
  box.textContent = showingAnswer ? card.a : card.q;
  box.className = showingAnswer ? "flashcard back" : "flashcard";
  document.getElementById("cardCount").textContent = (cardIndex + 1) + " / " + cards.length;
}

function flipCard() { showingAnswer = !showingAnswer; showCard(); }

function nextCard(step) {
  if (cards.length === 0) return;
  cardIndex = (cardIndex + step + cards.length) % cards.length;
  showingAnswer = false;
  showCard();
}

function addCard() {
  const q = document.getElementById("cardQ").value.trim();
  const a = document.getElementById("cardA").value.trim();
  if (q === "" || a === "") return false;
  cards.push({ q: q, a: a });
  save("cards", cards);
  cardIndex = cards.length - 1;
  showingAnswer = false;
  document.getElementById("cardQ").value = "";
  document.getElementById("cardA").value = "";
  showCard();
  return false;
}

function deleteCard() {
  if (cards.length === 0) return;
  cards.splice(cardIndex, 1);
  save("cards", cards);
  cardIndex = 0;
  showingAnswer = false;
  showCard();
}

openNote(0);
showCard();
