/*=============== NAVIGATION ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navList = navMenu.querySelector(".nav__list");
const navItems = [...navList.querySelectorAll(".nav__item")];

// 当前栏目就是默认展开项。
// Sculpture 页面找到 Works；主页没有这个标记，结果是 null。
const defaultItem = navList.querySelector(".is-current-section");

//媒体查询
const desktopLayout = window.matchMedia("(min-width: 601px)");
const hoverDevice = window.matchMedia("(hover: hover) and (pointer: fine)");

/* 统一设置子菜单：一次只展开一个 */
function openSubmenu(targetItem) {
  navItems.forEach((item) => {
    const button = item.querySelector(".nav__submenu-toggle");
    const submenu = item.querySelector(".nav__submenu");

    if (!button || !submenu) return;

    const isOpen =
      navMenu.classList.contains("show-menu") && item === targetItem;

    item.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));

    const name = item.querySelector(".nav__link").textContent.trim();
    button.setAttribute(
      "aria-label",
      `${isOpen ? "收起" : "展开"} ${name} 子菜单`,
    );
  });
}

/* 统一设置整个导航的开关 */
function setNavigationOpen(isOpen) {
  navMenu.classList.toggle("show-menu", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "关闭菜单" : "打开菜单");

  // 每次打开都恢复当前栏目的默认子菜单
  openSubmenu(isOpen ? defaultItem : null);
}

navToggle.addEventListener("click", () => {
  const isOpen = !navMenu.classList.contains("show-menu");
  setNavigationOpen(isOpen);

  if (!isOpen) {
    closeLanguage();
    closeSearch();
  }
});

navItems.forEach((item) => {
  const button = item.querySelector(".nav__submenu-toggle");

  // 中、大屏鼠标进入其他主菜单时，切换展开项
  item.addEventListener("pointerenter", (event) => {
    if (
      event.pointerType !== "mouse" ||
      !desktopLayout.matches ||
      !hoverDevice.matches
    ) {
      return;
    }

    openSubmenu(item);
  });

  // 保留键盘进入菜单时展开的能力
  item.addEventListener("focusin", (event) => {
    // 小屏的子菜单按钮由 click 控制，避免点击时切换两次
    if (
      !desktopLayout.matches &&
      event.target.closest(".nav__submenu-toggle")
    ) {
      return;
    }

    openSubmenu(item);
  });

  // 小屏点击按钮，展开或收起子菜单
  button?.addEventListener("click", () => {
    const wasOpen = item.classList.contains("is-open");
    openSubmenu(wasOpen ? null : item);
  });
});

// 鼠标离开整组导航后，恢复 Works。
// 如果键盘焦点仍在菜单中，则优先保留键盘正在操作的菜单。
navMenu.addEventListener("pointerleave", (event) => {
  if (
    event.pointerType !== "mouse" ||
    !desktopLayout.matches ||
    !hoverDevice.matches
  ) {
    return;
  }

  const focusedLink = navList.querySelector(":focus-visible");
  const focusedItem = focusedLink?.closest(".nav__item");

  openSubmenu(focusedItem || defaultItem);
});

// 键盘焦点离开左侧菜单后，恢复默认栏目
navList.addEventListener("focusout", (event) => {
  if (!navList.contains(event.relatedTarget)) {
    openSubmenu(defaultItem);
  }
});

// 点击菜单项之外的区域，恢复默认状态。
// 主页没有默认栏目，因此会收起子菜单。
document.addEventListener("click", (event) => {
  if (!navList.contains(event.target) && !navToggle.contains(event.target)) {
    openSubmenu(defaultItem);
  }
});

// 屏幕跨过布局断点时，重新恢复默认状态
desktopLayout.addEventListener("change", () => {
  openSubmenu(defaultItem);
});

// 只有允许自动展开、并且有当前栏目的页面，才自动打开导航。
const autoOpen = document.body.dataset.navAutoOpen !== "false";
setNavigationOpen(autoOpen && Boolean(defaultItem));

// 页面滚动时，收起导航和其他展开面板
window.addEventListener(
  "scroll",
  () => {
    setNavigationOpen(false);
    closeLanguage();
    closeSearch();
  },
  { passive: true },
);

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
