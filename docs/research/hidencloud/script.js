(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".btn-primary");

    buttons.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        btn.classList.remove("shine-active");
        void btn.offsetWidth;
        btn.classList.add("shine-active");
      });

      btn.addEventListener("animationend", (e) => {
        if (e.animationName === "shine") {
          btn.classList.remove("shine-active");
        }
      });
    });
  });
})();
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const plansSwitch = document.getElementById("plans-switch");
    if (plansSwitch) {
      plansSwitch.addEventListener("click", function () {
        // Toggle the class 'switch' on the button
        this.classList.toggle("switch");

        // Switch between Monthly and Annually
        const monthlyPrices = document.querySelectorAll("[data-plans-monthly]");
        const yearlyPrices = document.querySelectorAll("[data-plans-yearly]");

        // Toggle visibility of prices
        monthlyPrices.forEach((price) => {
          price.classList.toggle("hidden");
        });
        yearlyPrices.forEach((price) => {
          price.classList.toggle("hidden");
        });
      });
    }
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const plansMore = document.getElementById("plans-more");
    if (plansMore) {
      plansMore.addEventListener("click", function () {
        // Toggle the class 'switch' on the button
        this.classList.toggle("switch");

        // Switch between Monthly and Annually
        const more = document.querySelectorAll("[data-plans-more]");

        more.forEach((more) => {
          more.classList.toggle("hidden");
        });
      });
    }
  });
})();

// GAME SERVER SEARCH & SELECT
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search-games");
  const gamesList = document.getElementById("games-list");
  const activeListItem = document.getElementById("game-active-list-item");
  const activeImage = document.getElementById("game-active-image");
  const activeTitle = document.getElementById("game-active-title");
  const activeContent = document.getElementById("game-active-content");
  const gamesContents = document.getElementById("games-contents");

  // Ne rien faire si l'un des éléments n'existe pas
  if (
    !searchInput ||
    !gamesList ||
    !activeListItem ||
    !activeImage ||
    !activeTitle ||
    !activeContent ||
    !gamesContents
  ) {
    return;
  }

  // Recherche
  searchInput.addEventListener("input", function () {
    const val = searchInput.value.trim().toLowerCase();
    gamesList.querySelectorAll("li").forEach((li) => {
      const btn = li.querySelector("button");
      const title = btn?.getAttribute("data-game-title")?.toLowerCase() || "";
      const label = btn?.getAttribute("data-game-label")?.toLowerCase() || "";
      if (title.includes(val) || label.includes(val)) {
        li.classList.remove("hidden");
      } else {
        li.classList.add("hidden");
      }
    });
  });

  // Sélection d'un jeu
  gamesList.addEventListener("click", function (e) {
    const btn = e.target.closest(".game-list-btn");
    if (!btn) return;
    const li = btn.closest("li");
    if (!li) return;

    // Récupère les infos du jeu sélectionné
    const slug = li.getAttribute("data-game-slug");
    const title = btn.getAttribute("data-game-title");
    const image = btn.getAttribute("data-game-image");
    const label = btn.getAttribute("data-game-label");

    // Récupère les infos de l'actuel actif
    const prevSlug = activeListItem.getAttribute("data-game-slug");
    const prevTitle = activeListItem.getAttribute("data-game-title");
    const prevImage = activeListItem.getAttribute("data-game-image");
    const prevLabel = activeListItem.getAttribute("data-game-label");

    // Supprime tout <li> existant pour prevSlug (évite les doublons)
    const existingLi = gamesList.querySelector(
      `li[data-game-slug="${prevSlug}"]`
    );
    if (existingLi) {
      gamesList.removeChild(existingLi);
    }

    // Crée un nouvel <li> pour l'ancien actif
    const newLi = document.createElement("li");
    newLi.setAttribute("data-game-slug", prevSlug);
    const btnHtml = `
      <button class="game-list-btn flex w-full items-center justify-between cursor-pointer px-5 hover:bg-white/10 ease duration-300 py-3"
        data-game-title="${prevTitle}"
        data-game-image="${prevImage}"
        data-game-label="${prevLabel || ""}">
        <div class="flex items-center gap-5 px-4 py-2">
          <div>
            <img src="${prevImage}" class="h-auto w-7" alt="${prevTitle} logo">
          </div>
          <span>${prevTitle}</span>
        </div>
        ${
          prevLabel
            ? `<div class="px-4 py-2"><span class="text-primary font-bold">${prevLabel}</span></div>`
            : ""
        }
      </button>
    `;
    newLi.innerHTML = btnHtml;

    // Remplace l'élément sélectionné par l'ancien actif (swap)
    gamesList.replaceChild(newLi, li);

    // Met à jour l'actif
    activeListItem.setAttribute("data-game-slug", slug);
    activeListItem.setAttribute("data-game-title", title);
    activeListItem.setAttribute("data-game-image", image);
    activeListItem.setAttribute("data-game-label", label);

    activeListItem.innerHTML = `
      <div class="flex items-center gap-5 px-4 py-2">
        <div>
          <img src="${image}" class="h-auto w-7" alt="${title} logo">
        </div>
        ${title}
      </div>
      ${
        label
          ? `<div class="bg-white px-4 py-2 rounded-xl"><span class="text-primary font-bold">${label}</span></div>`
          : ""
      }
    `;

    // Met à jour la partie droite
    activeImage.src = image;
    activeImage.alt = title + " logo";
    activeTitle.textContent = title;

    // Trouve le contenu correspondant
    const contentP = gamesContents.querySelector(
      `[data-game-content="${slug}"]`
    );
    if (contentP) {
      activeContent.innerHTML = contentP.innerHTML;
    } else {
      activeContent.innerHTML = "";
    }

    // Cache le nouvel <li> si la recherche le cache
    if (searchInput.value.trim()) {
      const btn = newLi.querySelector("button");
      const t = btn?.getAttribute("data-game-title")?.toLowerCase() || "";
      const l = btn?.getAttribute("data-game-label")?.toLowerCase() || "";
      if (
        !t.includes(searchInput.value.trim().toLowerCase()) &&
        !l.includes(searchInput.value.trim().toLowerCase())
      ) {
        newLi.classList.add("hidden");
      }
    }
  });
});

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var sidebar = document.getElementById("mobile-sidebar");
    var burger = document.getElementById("burger-btn");
    var closeBtn = sidebar.querySelector(".close-btn");
    function openSidebar() {
      sidebar.classList.add("open");
      sidebar.classList.remove("-translate-y-full");
      sidebar.classList.remove("opacity-0");
      sidebar.style.opacity = "1";
      sidebar.style.transform = "translateY(0)";
      document.body.style.overflow = "hidden"; // Désactive le scroll body
      document.documentElement.style.overflow = "hidden"; // Désactive le scroll html
    }
    function closeSidebar() {
      sidebar.classList.remove("open");
      sidebar.classList.add("-translate-y-full");
      sidebar.style.transform = "";
      document.body.style.overflow = ""; // Réactive le scroll body
      document.documentElement.style.overflow = ""; // Réactive le scroll html
    }
    function updateBurgerDisplay() {
      if (window.innerWidth > 900) {
        closeSidebar();
      }
    }
    if (burger) burger.addEventListener("click", openSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
    sidebar.addEventListener("click", function (e) {
      if (e.target === sidebar) closeSidebar();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSidebar();
    });
    window.addEventListener("resize", updateBurgerDisplay);
  });
})();
