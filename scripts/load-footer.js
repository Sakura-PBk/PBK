// 公共文件中的站内链接统一从网站目录开始写。
const siteRoot = new URL("../", import.meta.url);

async function loadFooter() {
  const placeholder = document.getElementById("footer");
  if (!placeholder) return;

  try {
    const response = await fetch(new URL("components/footer.html", siteRoot));
    if (!response.ok) {
      throw new Error(`Footer 加载失败：HTTP ${response.status}`);
    }

    const template = document.createElement("template");
    template.innerHTML = await response.text();
    const footer = template.content.querySelector("footer");
    if (!footer) throw new Error("公共 Footer 文件缺少 footer 元素");

    footer.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (href && !href.startsWith("#")) {
        link.href = new URL(href, siteRoot).href;
      }
    });

    placeholder.replaceWith(footer);

    // 等按钮插入页面，再绑定原来的返回顶部事件。
    await import("./footer.js");
  } catch (error) {
    console.error("无法初始化公共 Footer：", error);
  }
}

loadFooter();
