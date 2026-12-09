document.querySelectorAll(".work-description").forEach((description, index) => {
  const more = description.querySelector(".work-description-more");
  const button = description.querySelector(".work-description-toggle");
  const facts = description
    .closest(".work-overview")
    ?.querySelector(".work-facts");

  // 没有折叠内容的页面，跳过处理
  if (!more || !button) return;

  // 有项目信息时，让按钮同时控制正文和信息表。
  if (facts) {
    more.id ||= `work-description-more-${index + 1}`;
    facts.id ||= `work-facts-${index + 1}`;
    facts.hidden = more.hidden;
    button.setAttribute("aria-controls", `${more.id} ${facts.id}`);
  }

  button.addEventListener("click", () => {
    more.hidden = !more.hidden;

    const isExpanded = !more.hidden;

    if (facts) facts.hidden = !isExpanded;

    button.textContent = isExpanded ? "Read Less" : "Read More";
    button.setAttribute("aria-expanded", String(isExpanded));
  });
});
