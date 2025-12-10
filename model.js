// ----- JOIN MODAL -----
const modal = document.querySelector(".join-modal");
const joinBtn = document.querySelector(".join-btn");
const modalClose = document.querySelector(".modal-close");

if (joinBtn) {
  joinBtn.addEventListener("click", () => {
    modal.classList.add("open");
    document.body.classList.add("no-scroll");
  });
}

modalClose.addEventListener("click", () => {
  modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
});
