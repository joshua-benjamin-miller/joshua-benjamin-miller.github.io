let allVisible = false;

// Set initial button text when the page loads
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toggle-all-btn");
  if (btn) btn.textContent = "Show Graph and Answers";
});

function toggleAll() {
  const sections = document.querySelectorAll(".fold-target");
  const btn = document.getElementById("toggle-all-btn");

  allVisible = !allVisible;

  sections.forEach(sec => {
    if (allVisible) sec.classList.add("show");
    else sec.classList.remove("show");
  });

  btn.textContent = allVisible
    ? "Hide Graph and Answers"
    : "Show Graph and Answers";
}
