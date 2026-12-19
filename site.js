(function () {
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function currentLang() {
    return root.getAttribute("data-lang") === "zh" ? "zh" : "en";
  }

  function updateThemeButton(theme) {
    var button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    var dark = theme === "dark";
    var zh = currentLang() === "zh";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.setAttribute(
      "aria-label",
      dark
        ? (zh ? "切换到浅色模式" : "Switch to light mode")
        : (zh ? "切换到深色模式" : "Switch to dark mode")
    );
    button.title = dark ? (zh ? "浅色" : "Light") : (zh ? "深色" : "Dark");
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateThemeButton(theme);
  }

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    localStorage.setItem("lang", lang);
    var button = document.querySelector("[data-lang-toggle]");
    if (button) {
      button.textContent = lang === "zh" ? "EN" : "中文";
      button.setAttribute(
        "aria-label",
        lang === "zh" ? "Switch to English" : "切换到中文"
      );
      button.title = lang === "zh" ? "English" : "中文";
    }
    updateThemeButton(currentTheme());
  }

  applyTheme(currentTheme());
  applyLang(currentLang());

  document.addEventListener("click", function (event) {
    var themeButton = event.target.closest("[data-theme-toggle]");
    if (themeButton) {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
      return;
    }
    var langButton = event.target.closest("[data-lang-toggle]");
    if (langButton) {
      applyLang(currentLang() === "zh" ? "en" : "zh");
    }
  });
})();