// === Author View ===
function addFlashcardEditor(front = "", back = "") {
  const div = document.createElement("div");
  div.className = "card p-2 mb-2";
  div.innerHTML = `
    <input class="form-control mb-1" placeholder="Front" value="${front}">
    <input class="form-control mb-1" placeholder="Back" value="${back}">
    <button class="btn btn-sm btn-outline-danger" onclick="this.parentElement.remove()">Remove</button>`;
  document.getElementById("flashcardsEditor").appendChild(div);
}

function addQuizEditor(q = "", a = "") {
  const div = document.createElement("div");
  div.className = "card p-2 mb-2";
  div.innerHTML = `
    <input class="form-control mb-1" placeholder="Question" value="${q}">
    <input class="form-control mb-1" placeholder="Answer" value="${a}">
    <button class="btn btn-sm btn-outline-danger" onclick="this.parentElement.remove()">Remove</button>`;
  document.getElementById("quizEditor").appendChild(div);
}

document.getElementById("btnAddFlashcard").onclick = () => addFlashcardEditor();
document.getElementById("btnAddQuestion").onclick = () => addQuizEditor();

document.getElementById("btnNew").onclick = () => {
  document.getElementById("authorForm").reset();
  document.getElementById("capId").value = "";
  document.getElementById("flashcardsEditor").innerHTML = "";
  document.getElementById("quizEditor").innerHTML = "";
  switchView("author");
};

document.getElementById("btnCancelAuthor").onclick = () => switchView("library");

document.getElementById("authorForm").onsubmit = e => {
  e.preventDefault();

  const cap = {
    id: document.getElementById("capId").value || Date.now().toString(),
    title: document.getElementById("capTitle").value,
    subject: document.getElementById("capSubject").value,
    level: document.getElementById("capLevel").value,
    description: document.getElementById("capDesc").value,
    notes: document.getElementById("capNotes").value.split("\n").filter(Boolean),
    flashcards: [...document.querySelectorAll("#flashcardsEditor .card")].map(div => ({
      front: div.children[0].value,
      back: div.children[1].value
    })),
    quiz: [...document.querySelectorAll("#quizEditor .card")].map(div => ({
      q: div.children[0].value,
      a: div.children[1].value
    }))
  };

  let capsules = loadAllCapsules();
  const index = capsules.findIndex(c => c.id === cap.id);
  if (index >= 0) capsules[index] = cap; else capsules.push(cap);
  saveAllCapsules(capsules);

  switchView("library");
  renderLibrary();
};