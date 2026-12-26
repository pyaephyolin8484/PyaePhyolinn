const projects = [
    {
      title: "Portfolio Website",
      desc: "Responsive dark-themed portfolio built with HTML, CSS Grid, and vanilla JS.",
      stack: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "WinForms Utility App",
      desc: "Desktop application built in C# with data viewing and conversion tools.",
      stack: ["C#", "WinForms", ".NET"]
    }
  ];
  
  function initPortfolio() {
    const grid = document.getElementById("project-grid");
    if (grid) {
      grid.innerHTML = projects
        .map(
          (p) =>
            '<article class="card">' +
            "<h3>" +
            p.title +
            "</h3>" +
            "<p>" +
            p.desc +
            "</p>" +
            '<div class="tags">' +
            p.stack.map((s) => '<span class="tag">' + s + "</span>").join("") +
            "</div>" +
            "</article>"
        )
        .join("");
    }
  
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  
    const menuBtn = document.getElementById("menuBtn");
    const navDrawer = document.getElementById("navDrawer");
    if (menuBtn && navDrawer) {
      menuBtn.addEventListener("click", () => {
        navDrawer.classList.toggle("open");
      });
    }
  }
  
  document.addEventListener("DOMContentLoaded", initPortfolio);