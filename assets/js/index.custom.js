const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const sidebarContent = document.getElementById("sidebarContent");
const sidebarClose = document.getElementById("sidebarClose");

sidebarToggle.addEventListener("click", () => {
  sidebarOverlay.classList.remove("opacity-0", "pointer-events-none");
  sidebarOverlay.classList.add("opacity-100");
  sidebarContent.classList.remove("-translate-x-full");
  sidebarContent.classList.add("translate-x-0");
});

sidebarClose.addEventListener("click", () => {
  sidebarOverlay.classList.remove("opacity-100");
  sidebarOverlay.classList.add("opacity-0", "pointer-events-none");
  sidebarContent.classList.remove("translate-x-0");
  sidebarContent.classList.add("-translate-x-full");
});

// Optional: Close when clicking outside
sidebarOverlay.addEventListener("click", (e) => {
  if (e.target === sidebarOverlay) {
    sidebarClose.click();
  }
});
