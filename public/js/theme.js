function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById("themeIcon");
  const theme = html.getAttribute("data-bs-theme");

  if (theme === "dark") {
    html.setAttribute("data-bs-theme", "light");
    localStorage.setItem("theme", "light");
    if (icon) icon.className = "fa-solid fa-moon";
  } else {
    html.setAttribute("data-bs-theme", "dark");
    localStorage.setItem("theme", "dark");
    if (icon) icon.className = "fa-solid fa-sun";
  }
}
