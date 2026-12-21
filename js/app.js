const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const currentPage = location.pathname.split("/").pop() || "index.html";

$$("nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

const menuButton = $(".menu-btn");

if (menuButton) {
  menuButton.addEventListener("click", () => {
    const navigation = $("nav");
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

function showToast(message) {
  const toast = $(".toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2400);
}

$$('[data-toast]').forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

$$('.gear-item input').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const group = checkbox.closest(".gear-group");
    const checkedCount = group.querySelectorAll("input:checked").length;
    const totalCount = group.querySelectorAll("input").length;

    group.querySelector(".gear-count").textContent = `${checkedCount}/${totalCount} LISTOS`;
  });
});

const preferencesButton = $("#prefs");

if (preferencesButton) {
  preferencesButton.addEventListener("click", () => {
    document.body.classList.toggle("compact");
    document.body.classList.toggle("high-contrast");
    showToast("Vista ajustada");
  });
}

const homePlanner = $("#home-quick-plan");

if (homePlanner) {
  homePlanner.addEventListener("submit", (event) => {
    event.preventDefault();
    const route = $("#home-route").value;
    const days = Math.min(90, Math.max(1, Number($("#home-days").value) || 14));
    window.location.href = `planifica.html?route=${encodeURIComponent(route)}&days=${days}`;
  });
}

const routeList = $("#route-list");

if (routeList) {
  const routeCards = $$(".route-card");
  const pathFilter = $("#path-filter");
  const difficultyFilter = $("#difficulty-filter");
  const distanceSort = $("#distance-sort");
  const routeCount = $("#route-count");

  function updateRoutes() {
    const selectedPath = pathFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    const sortOrder = distanceSort.value;

    const visibleRoutes = routeCards.filter((card) => {
      const matchesPath = !selectedPath || card.dataset.path === selectedPath;
      const matchesDifficulty = !selectedDifficulty || card.dataset.difficulty === selectedDifficulty;

      return matchesPath && matchesDifficulty;
    });

    routeCards.forEach((card) => {
      card.hidden = !visibleRoutes.includes(card);
    });

    if (sortOrder === "asc") {
      visibleRoutes.sort((first, second) => Number(first.dataset.distance) - Number(second.dataset.distance));
    }

    if (sortOrder === "desc") {
      visibleRoutes.sort((first, second) => Number(second.dataset.distance) - Number(first.dataset.distance));
    }

    visibleRoutes.forEach((card) => routeList.append(card));

    const routeLabel = visibleRoutes.length === 1 ? "RUTA" : "RUTAS";
    routeCount.textContent = `${visibleRoutes.length} ${routeLabel}`;
  }

  [pathFilter, difficultyFilter, distanceSort].forEach((control) => {
    control.addEventListener("change", updateRoutes);
  });

  updateRoutes();
}
