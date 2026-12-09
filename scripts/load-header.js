// 以这个脚本的位置确定网站目录，避免不同层级页面的相对路径出错。
const siteRoot = new URL("../", import.meta.url);

async function loadHeader() {
  const placeholder = document.getElementById("header");
  if (!placeholder) return;

  try {
    const response = await fetch(new URL("components/header.html", siteRoot));
    if (!response.ok) {
      throw new Error(`Header 加载失败：HTTP ${response.status}`);
    }

    const template = document.createElement("template");
    template.innerHTML = await response.text();
    const header = template.content.querySelector("header");
    if (!header) throw new Error("公共 Header 文件缺少 header 元素");

    // 公共文件中的链接统一从网站目录开始写，# 占位链接保持原样。
    header.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#")) {
        const target = new URL(href, siteRoot);
        // 列表页中指向自己的导航保留 #，避免再次加载当前页面。
        const isCurrentPage =
          link.closest(".nav__list") &&
          target.origin === window.location.origin &&
          target.pathname === window.location.pathname &&
          target.search === window.location.search &&
          !target.hash;
        link.href = isCurrentPage ? "#" : target.href;
      }
    });

    // 当前栏目由各页面的 body data-page 决定，不写死在公共 Header 中。
    header.querySelectorAll("[data-nav-page]").forEach((link) => {
      if (link.dataset.navPage === document.body.dataset.page) {
        link.setAttribute("aria-current", "page");
        link.closest(".nav__item")?.classList.add("is-current-section");
      }
    });

    placeholder.replaceWith(header);

    // 必须等 Header 插入页面后，再运行原来的导航交互代码。
    await import("./header.js");
  } catch (error) {
    console.error("无法初始化公共 Header：", error);
  }
}

loadHeader();
