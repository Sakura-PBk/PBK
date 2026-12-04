const galleryLinks = document.querySelectorAll(".work-gallery a");
const viewer = document.querySelector(".image-viewer");
const viewerImages = [...viewer.querySelectorAll(".image-viewer-image")];
let viewerImage = viewerImages[0];
const viewerCount = viewer.querySelector(".image-viewer-count");

const previousButton = viewer.querySelector(".image-viewer-prev");
const nextButton = viewer.querySelector(".image-viewer-next");
const closeButton = viewer.querySelector(".image-viewer-close");

let currentIndex = 0;
let isSwitching = false;
let isClosing = false;
let switchVersion = 0;
let activeAnimations = [];

// 根据序号显示对应的大图
function showImage(index) {
  currentIndex = (index + galleryLinks.length) % galleryLinks.length;

  const link = galleryLinks[currentIndex];

  viewerImage.src = link.href;
  viewerImage.alt = link.querySelector("img").alt;
  viewerCount.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
}

// direction：1 为下一张，-1 为上一张。
async function switchImage(direction) {
  if (isSwitching || isClosing || !viewer.open || galleryLinks.length < 2) return;

  isSwitching = true;
  const version = ++switchVersion;
  let animations = [];
  const nextIndex =
    (currentIndex + direction + galleryLinks.length) % galleryLinks.length;
  const oldImage = viewerImage;
  const nextImage = viewerImages.find((image) => image !== oldImage);
  const link = galleryLinks[nextIndex];

  try {
    nextImage.src = link.href;
    nextImage.alt = link.querySelector("img").alt;

    // 新图准备好后才切换，加载期间继续显示原图。
    await nextImage.decode();
    if (version !== switchVersion || !viewer.open) return;

    // 按图片元素自身宽度的百分比移动。
    const distance = 80 * direction;
    const options = {
      duration: 260,
      easing: "ease-in-out",
      fill: "forwards",
    };

    animations.push(
      oldImage.animate(
        [
          { transform: "translateX(0)", opacity: 1 },
          { transform: `translateX(${-distance}%)`, opacity: 0 },
        ],
        options,
      ),
    );
    animations.push(
      nextImage.animate(
        [
          { transform: `translateX(${distance}%)`, opacity: 0 },
          { transform: "translateX(0)", opacity: 1 },
        ],
        options,
      ),
    );
    activeAnimations = animations;

    await Promise.all(animations.map((animation) => animation.finished));
    if (version !== switchVersion || !viewer.open) return;

    // 动画结束后交换角色；透明度重新交给 CSS 的 is-current 控制。
    oldImage.classList.remove("is-current");
    oldImage.setAttribute("aria-hidden", "true");
    nextImage.classList.add("is-current");
    nextImage.removeAttribute("aria-hidden");

    viewerImage = nextImage;
    currentIndex = nextIndex;
    viewerCount.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
  } catch (error) {
    // 关闭时取消动画是正常操作；加载失败则保留原图。
    if (version === switchVersion && viewer.open) {
      console.error("图片切换失败：", error);
    }
  } finally {
    animations.forEach((animation) => animation.cancel());
    if (version === switchVersion) {
      activeAnimations = [];
      isSwitching = false;
    }
  }
}

// 点击图库中的图片
galleryLinks.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    showImage(index);
    viewer.showModal();
    document.documentElement.classList.add("is-viewing-image");
  });
});

// 上一张、下一张
previousButton.addEventListener("click", () => {
  switchImage(-1);
});

nextButton.addEventListener("click", () => {
  switchImage(1);
});

// 先播放淡出，再真正关闭 dialog；时长与 CSS 中的打开动画一致。
async function closeViewer() {
  if (isClosing || !viewer.open) return;
  isClosing = true;

  const animation = viewer.animate(
    [{ opacity: getComputedStyle(viewer).opacity }, { opacity: 0 }],
    { duration: 400, easing: "ease-out", fill: "forwards" },
  );

  try {
    await animation.finished;
  } catch {
    // 即使动画被取消，也要完成关闭。
  } finally {
    viewer.close();
    animation.cancel();
    isClosing = false;
  }
}

closeButton.addEventListener("click", closeViewer);

// Esc 默认会立刻关闭 dialog，拦截后也改为先淡出。
viewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeViewer();
});

// 点击关闭或按 Esc 后，都恢复页面滚动
viewer.addEventListener("close", () => {
  // 让关闭前的加载任务失效，并取消尚未完成的动画。
  switchVersion++;
  activeAnimations.forEach((animation) => animation.cancel());
  activeAnimations = [];
  isSwitching = false;
  document.documentElement.classList.remove("is-viewing-image");
});
