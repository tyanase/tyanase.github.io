// Filter the news table by the category id in the URL hash, e.g. /news/#paper
document.addEventListener("DOMContentLoaded", function () {
  const buttons = Array.from(document.querySelectorAll("[data-news-filter]"));
  const rows = document.querySelectorAll("[data-news-category]");

  const applyFilter = () => {
    const hash = window.location.hash.substring(1);
    const isKnown = buttons.some((button) => button.dataset.newsFilter === hash);
    const selected = isKnown ? hash : "all";

    rows.forEach((row) => {
      row.hidden = selected !== "all" && !row.dataset.newsCategory.split(" ").includes(selected);
    });
    buttons.forEach((button) => {
      const isSelected = button.dataset.newsFilter === selected;
      button.classList.toggle("active", isSelected);
      if (isSelected) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("hashchange", applyFilter);
  applyFilter();
});
