const portfolioItems = {
  Systems: [
    {
      title: "Asgard's Wrath Spawn System",
      description: "Custom spawn and deployment system.",
      type: "video",
      src: "Systems/AsgardsWrathSpawnSystem.mp4"
    },
    {
      title: "Intermission System",
      description: "Lobby and intermission management system.",
      type: "video",
      src: "Systems/IntermissionSystem.mp4"
    },
    {
      title: "Minigame System",
      description: "Custom minigame framework.",
      type: "video",
      src: "Systems/MinigameSystem.mp4"
    }
  ],

  Models: [
    {
      title: "Egyptian Obelisk Model",
      description: "Custom 3D model.",
      type: "image",
      src: "Models/EgyptianObeliskModel.png"
    },
    {
      title: "Headphones Model",
      description: "Custom 3D model.",
      type: "image",
      src: "Models/HeadphonesModel.png"
    },
    {
      title: "Sword Pack",
      description: "Weapon model collection.",
      type: "image",
      src: "Models/SwordPack.png"
    }
  ],

  Animations: [
    {
      title: "Combat Animations",
      description: "Custom combat animation package.",
      type: "video",
      src: "Animations/CombatAnimations.mp4"
    },
    {
      title: "Sky Smash Ability",
      description: "Ability animation showcase.",
      type: "video",
      src: "Animations/SkySmashAbility.mp4"
    }
  ],

  VFX: [
    {
      title: "VFX Pack 1",
      description: "Visual effects showcase.",
      type: "video",
      src: "VFX/VFXPack1.mp4"
    }
  ],

  UIs: [
    {
      title: "Buttons + Shop UI",
      description: "Custom Roblox interface package.",
      type: "video",
      src: "UIs/Buttons+ShopUi.mp4"
    }
  ]
};

const container = document.getElementById("portfolioContainer");
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightboxContent");
const closeLightbox = document.getElementById("closeLightbox");

function createPortfolio() {
  for (const category in portfolioItems) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.id = category;

    section.innerHTML = `
      <h2>${category}</h2>
      <div class="grid"></div>
    `;

    const grid = section.querySelector(".grid");

    portfolioItems[category].forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      let mediaElement = "";

      if (item.type === "image") {
        mediaElement = `<img src="${item.src}" alt="${item.title}">`;
      }

      if (item.type === "video") {
        mediaElement = `
          <video src="${item.src}" muted loop playsinline preload="metadata"></video>
        `;
      }

      card.innerHTML = `
        ${mediaElement}
        <div class="card-info">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      `;

      const video = card.querySelector("video");

      if (video) {
        card.addEventListener("mouseenter", () => {
          video.play();
        });

        card.addEventListener("mouseleave", () => {
          video.pause();
          video.currentTime = 0;
        });
      }

      card.addEventListener("click", () => {
        openLightbox(item);
      });

      grid.appendChild(card);
    });

    container.appendChild(section);
  }
}

function openLightbox(item) {
  lightbox.classList.add("active");

  if (item.type === "image") {
    lightboxContent.innerHTML = `
      <img src="${item.src}" alt="${item.title}">
    `;
  }

  if (item.type === "video") {
    lightboxContent.innerHTML = `
      <video src="${item.src}" controls autoplay playsinline></video>
    `;
  }
}

function closeLightboxWindow() {
  lightbox.classList.remove("active");
  lightboxContent.innerHTML = "";
}

closeLightbox.addEventListener("click", closeLightboxWindow);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightboxWindow();
  }
});

document.querySelectorAll(".category-nav button").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    document.getElementById(category).scrollIntoView({
      behavior: "smooth"
    });
  });
});

createPortfolio();