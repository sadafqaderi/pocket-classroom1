// === Learn View ===
let flashIndex = 0;
let currentCapsule = null;

function populateLearnDropdown() {
  const select = document.getElementById("learnSelect");
  const capsules = loadAllCapsules();
  select.innerHTML = `<option value="">Select a capsule...</option>`;
  capsules.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.title;
    select.appendChild(opt);
  });
}

document.getElementById("learnSelect").onchange = e => {
  const id = e.target.value;
  currentCapsule = id ? getCapsuleById(id) : null;
  showNotes();
  showFlashcard();
  showQuiz();
};

function showNotes() {
  const list = document.getElementById("notesList");
  list.innerHTML = "";
  if (!currentCapsule) return;
  currentCapsule.notes.forEach(n => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = n;
    list.appendChild(li);
  });
}

function showFlashcard() {
  const view = document.getElementById("flashcardView");
  if (!currentCapsule || currentCapsule.flashcards.length === 0) {
    view.textContent = "No flashcards.";
    return;
  }
  const fc = currentCapsule.flashcards[flashIndex];
  view.innerHTML = `
    <div class="flashcard" onclick="this.classList.toggle('flip')">
      <div class="side front">${fc.front}</div>
      <div class="side back">${fc.back}</div>
    </div>`;
}

function nextFlashcard() {
  if (!currentCapsule) return;
  flashIndex = (flashIndex + 1) % currentCapsule.flashcards.length;
  showFlashcard();
}

function prevFlashcard() {
  if (!currentCapsule) return;
  flashIndex = (flashIndex - 1 + currentCapsule.flashcards.length) % currentCapsule.flashcards.length;
  showFlashcard();
}

document.getElementById("btnNext").onclick = nextFlashcard;
document.getElementById("btnPrev").onclick = prevFlashcard;

function showQuiz() {
  const div = document.getElementById("quizView");
  div.innerHTML = "";
  if (!currentCapsule || currentCapsule.quiz.length === 0) {
    div.textContent = "No quiz questions.";
    return;
  }
  currentCapsule.quiz.forEach(q => {
    const el = document.createElement("div");
    el.className = "card p-2 mb-2";
    el.innerHTML = `<b>${q.q}</b><br><span class="small-muted">${q.a}</span>`;
    div.appendChild(el);
  });
}

document.getElementById("btnExport").onclick = () => {
  const id = document.getElementById("learnSelect").value;
  if (id) exportCapsule(id);
};