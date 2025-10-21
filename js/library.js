// === Library View ===
function renderLibrary() {
  const grid = document.getElementById("capsulesGrid");
  const capsules = loadAllCapsules();
  grid.innerHTML = "";

  if (capsules.length === 0) {
    grid.innerHTML = `<p class="text-muted">No capsules yet. Click <b>New Capsule</b> to create one.</p>`;
    return;
  }

  capsules.forEach(cap => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";
    col.innerHTML = `
      <div class="card p-3">
        <h5>${cap.title}</h5>
        <p class="small-muted mb-2">${cap.subject || ""} — ${cap.level || ""}</p>
        <p>${cap.description || ""}</p>
        <div class="d-flex justify-content-between">
          <button class="btn btn-sm btn-primary" onclick="openCapsule('${cap.id}')">Open</button>
          <button class="btn btn-sm btn-danger" onclick="deleteCapsuleAndRefresh('${cap.id}')">Delete</button>
        </div>
      </div>`;
    grid.appendChild(col);
  });
}

function deleteCapsuleAndRefresh(id) {
  if (confirm("Delete this capsule?")) {
    deleteCapsule(id);
    renderLibrary();
  }
}

function openCapsule(id) {
  const cap = getCapsuleById(id);
  if (!cap) return;
  document.getElementById("capId").value = cap.id;
  document.getElementById("capTitle").value = cap.title;
  document.getElementById("capSubject").value = cap.subject;
  document.getElementById("capLevel").value = cap.level;
  document.getElementById("capDesc").value = cap.description;
  document.getElementById("capNotes").value = (cap.notes || []).join("\n");

  // Flashcards
  const flashDiv = document.getElementById("flashcardsEditor");
  flashDiv.innerHTML = "";
  (cap.flashcards || []).forEach(fc => addFlashcardEditor(fc.front, fc.back));

  // Quiz
  const quizDiv = document.getElementById("quizEditor");
  quizDiv.innerHTML = "";
  (cap.quiz || []).forEach(q => addQuizEditor(q.q, q.a));

  switchView("author");
}