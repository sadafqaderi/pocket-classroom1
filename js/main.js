// ===== Navigation & View Handling =====
const views = {
  library: document.getElementById("view-library"),
  author: document.getElementById("view-author"),
  learn: document.getElementById("view-learn")
};

const navButtons = document.querySelectorAll('button[data-view]');
let currentId = null;

function showView(name) {
  Object.values(views).forEach(v => v.classList.add("hidden"));
  views[name].classList.remove("hidden");

  // دکمه فعال
  navButtons.forEach(btn => btn.classList.remove("active"));
  document.querySelector(`button[data-view="${name}"]`).classList.add("active");

  // عملکرد بخش‌ها
  if (name === "library" && typeof renderLibrary === "function") renderLibrary();
  if (name === "author" && typeof fillAuthorFormIfEditing === "function") fillAuthorFormIfEditing();
  if (name === "learn" && typeof loadLearnView === "function") loadLearnView();
}

// اتصال کلیک‌ها
navButtons.forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

// نمایش اولیه
showView("library");