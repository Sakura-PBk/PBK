import { works } from "../data/works.js";

// gif switch for mobile devices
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

//music play function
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

//generate html for sculpture grid
const sculptureWorks = works
  .filter((work) => {
    return work.category === "sculpture";
  })
  .reverse();

const worksGrid = document.querySelector("#works-grid");

function renderSculptureGrid() {
  let cardsHTML = "";

  sculptureWorks.forEach((work, index) => {
    cardsHTML += `
      <div class="work-card">
        <a class="work-card-image" href="./sculpture/${work.id}.html">
          <img
            src="${work.cover}"
            alt="${work.title}作品预览"
            loading="${index < 4 ? "eager" : "lazy"}"
          />
        </a>
        <p>
          <a href="./sculpture/${work.id}.html">${work.title}, ${work.year}</a>
        </p>
      </div>
    `;
  });

  //在已有代码后面增加html
  worksGrid.insertAdjacentHTML("beforeend", cardsHTML);
}

renderSculptureGrid();
