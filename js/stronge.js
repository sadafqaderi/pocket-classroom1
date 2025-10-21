// === Local Storage Management ===
const STORAGE_KEY = "pocketClassroomCapsules";

function saveAllCapsules(capsules) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
}

function loadAllCapsules() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function getCapsuleById(id) {
  const capsules = loadAllCapsules();
  return capsules.find(c => c.id === id);
}

function deleteCapsule(id) {
  let capsules = loadAllCapsules();
  capsules = capsules.filter(c => c.id !== id);
  saveAllCapsules(capsules);
}

function exportCapsule(id) {
  const capsule = getCapsuleById(id);
  if (!capsule) return;
  const blob = new Blob([JSON.stringify(capsule, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${capsule.title}.json`;
  link.click();
}

function importCapsule(file, callback) {
  const reader = new FileReader();
  reader.onload = e => {
    const imported = JSON.parse(e.target.result);
    let capsules = loadAllCapsules();
    imported.id = Date.now().toString();
    capsules.push(imported);
    saveAllCapsules(capsules);
    callback();
  };
  reader.readAsText(file);
}