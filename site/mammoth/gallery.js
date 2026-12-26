(() => {
  const dialog = document.getElementById("viewer");
  const links = Array.from(document.querySelectorAll("a[data-gallery]"));
  if (!dialog || typeof dialog.showModal !== "function" || !links.length) return;
  const image = document.getElementById("viewer-image");
  const caption = document.getElementById("viewer-caption");
  const position = document.getElementById("viewer-position");
  const close = document.getElementById("viewer-close");
  let current = 0;
  let returnFocus = null;
  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.title;
    position.textContent = `${current + 1} / ${links.length}`;
  };
  links.forEach((link, index) => link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    returnFocus = link;
    show(index);
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener("click", () => dialog.close());
  document.getElementById("viewer-prev").addEventListener("click", () => show(current - 1));
  document.getElementById("viewer-next").addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    if (returnFocus) returnFocus.focus({preventScroll: true});
    returnFocus = null;
  });
})();
