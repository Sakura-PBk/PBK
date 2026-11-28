/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");

navToggle.addEventListener("click", () => {
  //显现菜单
  const isOpen = navMenu.classList.toggle("show-menu");
  //根据是否显现菜单，改变aria-label属性，切换button icon的显示样式
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "关闭菜单" : "打开菜单");

  if (!isOpen) {
    closeLanguage();
    closeSearch();
  }
});

/*=============== SHOW SUBMENU ===============*/

document.querySelectorAll(".nav__submenu-toggle").forEach((button) => {
  // 找到这个按钮所属的菜单项
  const navItem = button.closest(".nav__item");
  const name = navItem.querySelector(".nav__link").textContent.trim();

  button.addEventListener("click", () => {
    const isOpen = navItem.classList.toggle("is-open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute(
      "aria-label",
      `${isOpen ? "收起" : "展开"} ${name} 子菜单`,
    );
  });

  document.addEventListener("click", (event) => {
    if (!navItem.contains(event.target)) {
      navItem.classList.remove("is-open");

      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", `展开 ${name} 子菜单`);
    }
  });
});

/*=============== CHANGE LANGUAGE FUNCTION ===============*/
const languageContainer = document.querySelector(".change-language-container");
const currentLanguageButton = document.querySelector(".js-current-language");

function closeLanguage() {
  languageContainer.classList.remove("is-open");
  currentLanguageButton.setAttribute("aria-expanded", "false");
}

//显示下拉语言选项栏
currentLanguageButton.addEventListener("click", () => {
  const isOpen = languageContainer.classList.toggle("is-open");
  currentLanguageButton.setAttribute("aria-expanded", String(isOpen));
});

//选择其他语言
document.querySelectorAll(".js-language-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const originalLanguage = currentLanguageButton
      .querySelector("span")
      .textContent.trim();
    const selectedLanguage = button.textContent.trim();
    //交换文字
    currentLanguageButton.querySelector("span").textContent = selectedLanguage;
    button.textContent = originalLanguage;

    //选择后退出选择框
    closeLanguage();
  });
});

// 点击语言菜单外部时关闭
document.addEventListener("click", (event) => {
  if (!languageContainer.contains(event.target)) {
    closeLanguage();
  }
});

/*=============== CHANGE DAY/NIGHT MODE ===============*/

//store theme
function storeTheme(theme) {
  localStorage.setItem("theme", theme);
}

// 同时应用页面配色和按钮图标
const themeToggle = document.getElementById("mode-change");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  themeToggle.classList.toggle("is-dark", theme === "dark");
}

// 页面加载时，恢复保存的主题
const savedTheme = localStorage.getItem("theme");

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  //切换icon
  const isDark = themeToggle.classList.contains("is-dark");

  const nextTheme = isDark ? "light" : "dark";

  applyTheme(nextTheme);
  storeTheme(nextTheme);
});

/*=============== SEARCH FUNCTION ===============*/
const searchToggle = document.getElementById("search-toggle");
const searchPanel = document.getElementById("search-panel");
const searchContainer = document.getElementById("search-container");

function closeSearch() {
  searchPanel.classList.remove("is-open");
  searchToggle.setAttribute("aria-expanded", "false");
  searchToggle.setAttribute("aria-label", "打开搜索");
}

searchToggle.addEventListener("click", () => {
  const isOpen = searchPanel.classList.toggle("is-open");

  searchToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle.setAttribute("aria-label", isOpen ? "关闭搜索" : "打开搜索");
});

document.addEventListener("click", (event) => {
  if (!searchContainer.contains(event.target)) {
    closeSearch();
  }
});
