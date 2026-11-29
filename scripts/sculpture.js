const gifSwitch = document.querySelector(".gif-switch");
const gifImage = gifSwitch.querySelector("img");

const gifNames = ["Roxy", "Sophie", "Alice"];
let currentIndex = 0;

gifSwitch.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % gifNames.length;

  const name = gifNames[currentIndex];
  gifImage.src = `../images/gif/${name}.webp`;
  gifImage.alt = name;
});

const musicIcon = document.querySelector(".gif-switch i");
const music = document.querySelector("#background-music");

musicIcon.addEventListener("click", async (event) => {
  event.stopPropagation(); // 点击音乐图标时，不切换 GIF

  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      console.error("音乐播放失败：", error);
    }
  } else {
    music.pause();
  }
});

// 用实际播放状态控制图标颜色
music.addEventListener("playing", () => {
  musicIcon.classList.add("is-active");
});

music.addEventListener("pause", () => {
  musicIcon.classList.remove("is-active");
});

music.addEventListener("error", () => {
  musicIcon.classList.remove("is-active");
});
