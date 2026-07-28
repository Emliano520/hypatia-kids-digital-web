const totalPages = 37;
const pages = Array.from({ length: totalPages }, (_, index) => {
  const page = String(index + 1).padStart(2, "0");
  return `assets/pages/page-${page}.jpg`;
});

let currentPage = 1;
let zoom = 1;
let spreadMode = false;

const stage = document.querySelector("#stage");
const pageLabel = document.querySelector("#pageLabel");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const singleButton = document.querySelector("#singleButton");
const spreadButton = document.querySelector("#spreadButton");
const zoomInButton = document.querySelector("#zoomInButton");
const zoomOutButton = document.querySelector("#zoomOutButton");
const thumbList = document.querySelector("#thumbList");

function pageSrc(page) {
  return pages[page - 1];
}

function visiblePages() {
  if (!spreadMode || currentPage === 1) {
    return [currentPage];
  }

  const leftPage = currentPage % 2 === 0 ? currentPage : currentPage - 1;
  return [leftPage, leftPage + 1].filter((page) => page <= totalPages);
}

function renderStage() {
  const pageNumbers = visiblePages();
  stage.innerHTML = pageNumbers
    .map(
      (page) => `
        <article class="page" style="transform: scale(${zoom})">
          <img src="${pageSrc(page)}" alt="Pagina ${page} de la revista" />
          <p class="page-number">Pagina ${page}</p>
        </article>
      `,
    )
    .join("");

  pageLabel.textContent = `Pagina ${currentPage} de ${totalPages}`;
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;
  zoomOutButton.disabled = zoom <= 0.7;
  zoomInButton.disabled = zoom >= 1.6;
  singleButton.classList.toggle("active", !spreadMode);
  spreadButton.classList.toggle("active", spreadMode);
  updateThumbs();
}

function renderThumbs() {
  thumbList.innerHTML = pages
    .map(
      (src, index) => `
        <button class="thumb" type="button" data-page="${index + 1}" aria-label="Ir a pagina ${index + 1}">
          <img src="${src}" alt="" />
          <span>${index + 1}</span>
        </button>
      `,
    )
    .join("");

  thumbList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    currentPage = Number(button.dataset.page);
    renderStage();
  });
}

function updateThumbs() {
  document.querySelectorAll(".thumb").forEach((thumb) => {
    thumb.classList.toggle("active", Number(thumb.dataset.page) === currentPage);
  });
}

function goToPrevious() {
  currentPage = Math.max(1, currentPage - (spreadMode && currentPage > 2 ? 2 : 1));
  renderStage();
}

function goToNext() {
  currentPage = Math.min(totalPages, currentPage + (spreadMode && currentPage > 1 ? 2 : 1));
  renderStage();
}

prevButton.addEventListener("click", goToPrevious);
nextButton.addEventListener("click", goToNext);

singleButton.addEventListener("click", () => {
  spreadMode = false;
  renderStage();
});

spreadButton.addEventListener("click", () => {
  spreadMode = true;
  renderStage();
});

zoomOutButton.addEventListener("click", () => {
  zoom = Math.max(0.7, Number((zoom - 0.1).toFixed(1)));
  renderStage();
});

zoomInButton.addEventListener("click", () => {
  zoom = Math.min(1.6, Number((zoom + 0.1).toFixed(1)));
  renderStage();
});

stage.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") goToPrevious();
  if (event.key === "ArrowRight") goToNext();
});

renderThumbs();
renderStage();
