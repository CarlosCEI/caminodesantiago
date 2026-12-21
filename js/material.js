const packingItems = [
  { id: "backpack", name: "Mochila ajustada y probada", category: "sleep", grams: 1250, essential: true, detail: "Prueba el ajuste con el peso que llevarás.", recommends: { all: true } },
  { id: "shoes", name: "Calzado de marcha ya probado", category: "clothing", grams: 780, essential: true, detail: "Usa el calzado antes del viaje para comprobar el ajuste.", recommends: { all: true } },
  { id: "socks", name: "Calcetines de marcha · 3 pares", category: "clothing", grams: 180, essential: true, detail: "Lleva pares secos y adecuados a tu calzado.", recommends: { all: true } },
  { id: "walking-poles", name: "Bastones plegables", category: "clothing", grams: 460, detail: "Pueden ayudar en pendientes; comprueba si te resultan cómodos.", recommends: { terrain: ["mountain"] } },
  { id: "shirts", name: "Camisetas transpirables · 2", category: "clothing", grams: 260, essential: true, detail: "Una puesta y otra de recambio.", recommends: { all: true } },
  { id: "trousers", name: "Pantalón de marcha", category: "clothing", grams: 320, essential: true, detail: "Elige una prenda cómoda para caminar.", recommends: { all: true } },
  { id: "shorts", name: "Pantalón corto ligero", category: "clothing", grams: 180, detail: "Opcional según la temporada.", recommends: { seasons: ["summer"] } },
  { id: "warm-layer", name: "Capa térmica ligera", category: "clothing", grams: 310, detail: "Capa adicional para frío o cambios de tiempo.", recommends: { seasons: ["autumn", "winter"], terrain: ["mountain"] } },
  { id: "rain-jacket", name: "Chaqueta impermeable", category: "clothing", grams: 340, essential: true, detail: "Comprueba impermeabilidad y ventilación.", recommends: { all: true } },
  { id: "rain-trousers", name: "Pantalón impermeable", category: "clothing", grams: 230, detail: "Puede ser útil con lluvia persistente.", recommends: { seasons: ["autumn", "winter"], terrain: ["coast", "galicia"] } },
  { id: "hat", name: "Gorra o sombrero", category: "clothing", grams: 85, essential: true, detail: "Protección para jornadas expuestas al sol.", recommends: { seasons: ["spring", "summer"] } },
  { id: "gloves", name: "Guantes y braga de cuello", category: "clothing", grams: 120, detail: "Abrigo compacto para viento y frío.", recommends: { seasons: ["autumn", "winter"], terrain: ["mountain"] } },
  { id: "spare-clothes", name: "Ropa seca para descansar", category: "clothing", grams: 350, essential: true, detail: "Una muda cómoda para después de caminar.", recommends: { all: true } },
  { id: "backpack-cover", name: "Funda impermeable para mochila", category: "sleep", grams: 90, detail: "Alternativa ligera: bolsas estancas dentro de la mochila.", recommends: { seasons: ["autumn", "winter"], terrain: ["coast", "galicia"] } },
  { id: "sleeping-bag", name: "Saco ligero según alojamiento", category: "sleep", grams: 650, essential: true, detail: "Consulta el equipamiento del alojamiento reservado.", recommends: { all: true } },
  { id: "earplugs", name: "Tapones para dormir", category: "sleep", grams: 8, detail: "Pequeños y útiles en dormitorios compartidos.", recommends: { all: true } },
  { id: "micro-towel", name: "Toalla compacta", category: "sleep", grams: 120, detail: "Una toalla de secado rápido ocupa poco.", recommends: { all: true } },
  { id: "headlamp", name: "Luz frontal pequeña", category: "sleep", grams: 75, detail: "Comprueba la batería y lleva el cable necesario.", recommends: { seasons: ["autumn", "winter"] } },
  { id: "water-bottle", name: "Botella o bolsa de hidratación", category: "health", grams: 160, essential: true, detail: "El recipiente vacío; ajusta la capacidad al tramo.", recommends: { all: true } },
  { id: "sun-protection", name: "Protector solar y gafas", category: "health", grams: 160, essential: true, detail: "Revisa la previsión y renueva la protección durante el día.", recommends: { all: true } },
  { id: "first-aid", name: "Botiquín personal básico", category: "health", grams: 120, essential: true, detail: "Adapta su contenido a tus necesidades personales.", recommends: { all: true } },
  { id: "blister-kit", name: "Cuidado de ampollas", category: "health", grams: 45, essential: true, detail: "Incluye el material que sabes utilizar.", recommends: { all: true } },
  { id: "medication", name: "Medicación habitual", category: "health", grams: 70, essential: true, detail: "Lleva lo que necesites durante el recorrido.", recommends: { all: true } },
  { id: "water-treatment", name: "Tratamiento de agua opcional", category: "health", grams: 35, detail: "Valora su utilidad según tu ruta y los puntos de agua.", recommends: { terrain: ["mountain"] } },
  { id: "toiletries", name: "Higiene personal compacta", category: "health", grams: 260, detail: "Envases pequeños y solo lo necesario.", recommends: { all: true } },
  { id: "id", name: "Documento de identidad y tarjetas", category: "documents", grams: 35, essential: true, detail: "Guárdalos protegidos y a mano.", recommends: { all: true } },
  { id: "credential", name: "Credencial del peregrino", category: "documents", grams: 25, essential: true, detail: "Confirma dónde conseguirla y cómo sellarla.", recommends: { all: true } },
  { id: "phone", name: "Móvil con mapas descargados", category: "tech", grams: 210, essential: true, detail: "Descarga la ruta para consultar sin cobertura.", recommends: { all: true } },
  { id: "power-bank", name: "Batería externa compacta", category: "tech", grams: 180, essential: true, detail: "Comprueba cables y carga antes de salir.", recommends: { all: true } },
  { id: "charger", name: "Cargador y cable", category: "tech", grams: 110, essential: true, detail: "Comprueba que sea compatible con tus dispositivos.", recommends: { all: true } },
  { id: "offline-guide", name: "Guía o mapas sin conexión", category: "tech", grams: 0, detail: "El peso es cero si llevas la guía en el móvil.", recommends: { all: true } },
  { id: "dry-bags", name: "Bolsas estancas reutilizables", category: "extras", grams: 55, detail: "Ayudan a separar ropa seca y objetos pequeños.", recommends: { seasons: ["autumn", "winter"], terrain: ["coast", "galicia"] } },
  { id: "snacks", name: "Pequeño tentempié para la etapa", category: "extras", grams: 180, detail: "Ajusta comida y agua a la etapa prevista.", recommends: { terrain: ["mountain"] } },
  { id: "laundry-line", name: "Cordel ligero para ropa", category: "extras", grams: 35, detail: "Opcional: a menudo puedes encontrar alternativas en el alojamiento.", recommends: { all: true } },
  { id: "sleep-liner", name: "Sábana saco", category: "sleep", grams: 140, detail: "Valora si encaja con el alojamiento y la estación.", recommends: { seasons: ["summer"] } },
  { id: "waterproof-socks", name: "Calcetines de recambio impermeables", category: "clothing", grams: 90, detail: "Opción para días húmedos; comprueba que te resulten cómodos.", recommends: { seasons: ["autumn", "winter"], terrain: ["coast", "galicia"] } },
];

const gearCategories = [
  { id: "clothing", name: "Ropa y marcha", code: "A1", description: "Capas, calzado y protección para caminar." },
  { id: "sleep", name: "Mochila y descanso", code: "A2", description: "Carga, descanso y organización." },
  { id: "health", name: "Salud e hidratación", code: "A3", description: "Cuidados básicos para la jornada." },
  { id: "documents", name: "Documentación", code: "A4", description: "Credencial y documentos personales." },
  { id: "tech", name: "Tecnología y orientación", code: "A5", description: "Energía, mapas y comunicación." },
  { id: "extras", name: "Extras opcionales", code: "A6", description: "Pequeños añadidos según tu plan." },
];

const seasonNames = {
  spring: "PRIMAVERA",
  summer: "VERANO",
  autumn: "OTOÑO",
  winter: "INVIERNO",
};

const terrainNames = {
  mixed: "Terreno mixto",
  coast: "Costa y viento",
  mountain: "Montaña y desnivel",
  galicia: "Galicia y lluvia",
};

const storageKey = "camino-santiago-gear-v1";
const seasonSelect = document.querySelector("#gear-season");
const terrainSelect = document.querySelector("#gear-terrain");
const targetInput = document.querySelector("#gear-target");
const searchInput = document.querySelector("#gear-search");
const catalog = document.querySelector("#gear-catalog");
const itemCount = document.querySelector("#gear-total-items");
const emptyMessage = document.querySelector("#gear-empty");
const filterButtons = [...document.querySelectorAll("[data-gear-filter]")];

function initialGearState() {
  return {
    checked: packingItems.filter((item) => item.essential).map((item) => item.id),
    season: "spring",
    terrain: "mixed",
    target: 8,
  };
}

function loadGearState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(storageKey));
    if (!savedState) return initialGearState();

    return {
      ...initialGearState(),
      ...savedState,
      checked: Array.isArray(savedState.checked) ? savedState.checked : initialGearState().checked,
    };
  } catch {
    return initialGearState();
  }
}

let gearState = loadGearState();
let activeGearFilter = "all";

function saveGearState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(gearState));
    const status = document.querySelector("#gear-save-status");
    status?.classList.add("is-saved");
  } catch {
    const status = document.querySelector("#gear-save-status");
    if (status) status.textContent = "El guardado local no está disponible en este navegador";
  }
}

function getItemRecommendation(item) {
  const rule = item.recommends || {};
  if (rule.all) return true;

  const matchesSeason = rule.seasons?.includes(gearState.season) || false;
  const matchesTerrain = rule.terrain?.includes(gearState.terrain) || false;
  return matchesSeason || matchesTerrain;
}

function getVisibleItems() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");

  return packingItems.filter((item) => {
    const matchesQuery = `${item.name} ${item.detail}`.toLocaleLowerCase("es").includes(query);
    const matchesFilter =
      activeGearFilter === "all" ||
      (activeGearFilter === "essentials" && item.essential) ||
      item.category === activeGearFilter;

    return matchesQuery && matchesFilter;
  });
}

function renderGearCatalog() {
  const visibleItems = getVisibleItems();

  catalog.innerHTML = gearCategories
    .map((category) => {
      const items = visibleItems.filter((item) => item.category === category.id);
      if (!items.length) return "";

      return `
        <section class="gear-category" aria-labelledby="gear-category-${category.id}">
          <div class="gear-category-heading">
            <span class="category-code">${category.code}</span>
            <div>
              <h3 id="gear-category-${category.id}">${category.name}</h3>
              <p>${category.description}</p>
            </div>
            <span class="category-selected">${items.filter((item) => gearState.checked.includes(item.id)).length}/${items.length}</span>
          </div>
          <div class="gear-item-list">
            ${items.map(renderGearItem).join("")}
          </div>
        </section>
      `;
    })
    .join("");

  itemCount.textContent = String(packingItems.length);
  emptyMessage.hidden = visibleItems.length > 0;

  catalog.querySelectorAll("[data-gear-item]").forEach((input) => {
    input.addEventListener("change", () => {
      const itemId = input.dataset.gearItem;
      gearState.checked = input.checked
        ? [...new Set([...gearState.checked, itemId])]
        : gearState.checked.filter((id) => id !== itemId);
      saveGearState();
      renderGearCatalog();
      updateGearSummary();
    });
  });
}

function renderGearItem(item) {
  const isChecked = gearState.checked.includes(item.id);
  const isRecommended = getItemRecommendation(item);
  const weight = item.grams === 0 ? "digital" : `${item.grams} g`;

  return `
    <label class="gear-item-card ${isChecked ? "is-checked" : ""} ${isRecommended ? "is-recommended" : ""}">
      <input type="checkbox" data-gear-item="${item.id}" ${isChecked ? "checked" : ""}>
      <span class="gear-checkmark" aria-hidden="true">✓</span>
      <span class="gear-item-copy">
        <span class="gear-item-name">${item.name}${item.essential ? '<span class="essential-mark">ESENCIAL</span>' : ""}</span>
        <span class="gear-item-detail">${item.detail}</span>
      </span>
      ${isRecommended ? '<span class="recommend-mark">SUGERIDO</span>' : ""}
      <span class="gear-item-weight">${weight}</span>
    </label>
  `;
}

function updateGearSummary() {
  const selectedItems = packingItems.filter((item) => gearState.checked.includes(item.id));
  const selectedEssentials = selectedItems.filter((item) => item.essential).length;
  const totalEssentials = packingItems.filter((item) => item.essential).length;
  const totalWeight = selectedItems.reduce((sum, item) => sum + item.grams, 0);
  const totalKilograms = totalWeight / 1000;
  const weightText = totalKilograms.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const progressPercent = Math.round((selectedItems.length / packingItems.length) * 100);
  const goalPercent = Math.min(Math.round((totalKilograms / gearState.target) * 100), 100);
  const weightTrack = document.querySelector(".weight-track");

  document.querySelector("#gear-progress-count").textContent = `${selectedItems.length} / ${packingItems.length}`;
  document.querySelector("#gear-progress-copy").textContent = `${progressPercent}% del inventario marcado`;
  document.querySelector("#gear-weight").textContent = weightText;
  document.querySelector("#gear-weight-copy").textContent = `Objetivo: ${gearState.target} kg`;
  document.querySelector("#gear-essential-count").textContent = `${selectedEssentials} / ${totalEssentials}`;
  document.querySelector("#gear-season-label").textContent = seasonNames[gearState.season];
  document.querySelector("#gear-terrain-label").textContent = terrainNames[gearState.terrain];
  document.querySelector("#gear-target-value").textContent = `${gearState.target} kg`;
  document.querySelector("#gear-target-caption").textContent = `OBJETIVO · ${gearState.target} kg`;
  document.querySelector("#gear-weight-bar").style.width = `${goalPercent}%`;
  document.querySelector(".weight-goal-marker").style.left = `${(gearState.target / 14) * 100}%`;
  weightTrack.setAttribute("aria-valuenow", String(goalPercent));
  document.querySelector("#gear-weight-message").textContent = getWeightMessage(totalKilograms);
  document.querySelector("#gear-weight-state").textContent = getWeightState(totalKilograms);

  renderBreakdown(selectedItems, totalWeight);
  updateTips();
}

function getWeightMessage(totalKilograms) {
  if (totalKilograms === 0) return "Añade artículos para ver cómo se compara tu peso con el objetivo.";
  if (totalKilograms <= gearState.target) return "Vas dentro de tu objetivo. Comprueba que no falte nada que necesites.";
  return `Tu selección supera el objetivo en ${(totalKilograms - gearState.target).toLocaleString("es-ES", { maximumFractionDigits: 1 })} kg. Revisa primero los artículos opcionales.`;
}

function getWeightState(totalKilograms) {
  if (totalKilograms === 0) return "EN ESPERA";
  if (totalKilograms > gearState.target) return "REVISAR CARGA";
  return "DENTRO DEL OBJETIVO";
}

function renderBreakdown(selectedItems, totalWeight) {
  const breakdown = document.querySelector("#gear-breakdown");

  breakdown.innerHTML = gearCategories
    .map((category) => {
      const categoryWeight = selectedItems
        .filter((item) => item.category === category.id)
        .reduce((sum, item) => sum + item.grams, 0);
      if (!categoryWeight) return "";

      const percent = totalWeight ? Math.max(Math.round((categoryWeight / totalWeight) * 100), 5) : 0;

      return `
        <div class="breakdown-row">
          <div class="breakdown-label"><span>${category.name}</span><b>${categoryWeight} g</b></div>
          <div class="breakdown-track"><span style="width: ${percent}%"></span></div>
        </div>
      `;
    })
    .join("") || '<p class="breakdown-empty">Marca equipo para calcular la distribución.</p>';
}

function updateTips() {
  const tips = {
    mixed: {
      title: "Viaja ligero, camina mejor.",
      copy: "El peso exacto depende de tu equipo. Prueba la mochila cargada antes de empezar y ajústala a tu comodidad.",
      points: ["Deja margen para el agua y la comida.", "Lleva calzado ya probado."],
    },
    coast: {
      title: "Costa: piensa en viento y lluvia.",
      copy: "En el Norte y en la costa, el tiempo puede cambiar durante el día. Revisa la previsión local antes de cada etapa.",
      points: ["Protege la ropa seca en bolsas estancas.", "Una capa impermeable debe quedar accesible."],
    },
    mountain: {
      title: "Montaña: revisa cada jornada.",
      copy: "El desnivel y el tiempo influyen en lo que conviene llevar. Ajusta agua, ropa y ritmo a la etapa prevista.",
      points: ["Consulta el perfil de elevación.", "Prueba bastones y calzado antes de salir."],
    },
    galicia: {
      title: "Galicia: prepárate para la humedad.",
      copy: "Aunque el cielo parezca despejado, la lluvia puede aparecer. Organiza el equipo para tener una muda seca a mano.",
      points: ["Separa lo seco de lo húmedo.", "Comprueba la impermeabilidad de la mochila."],
    },
  };
  const tip = tips[gearState.terrain];

  document.querySelector("#gear-tip-title").textContent = tip.title;
  document.querySelector("#gear-tip-copy").textContent = tip.copy;
  document.querySelector("#gear-tip-list").innerHTML = tip.points
    .map((point) => `<span><i>↗</i>${point}</span>`)
    .join("");
}

function setActiveFilter(filter) {
  activeGearFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.gearFilter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderGearCatalog();
}

function initialiseGearControls() {
  seasonSelect.value = gearState.season;
  terrainSelect.value = gearState.terrain;
  targetInput.value = String(gearState.target);

  seasonSelect.addEventListener("change", () => {
    gearState.season = seasonSelect.value;
    saveGearState();
    renderGearCatalog();
    updateGearSummary();
  });

  terrainSelect.addEventListener("change", () => {
    gearState.terrain = terrainSelect.value;
    saveGearState();
    renderGearCatalog();
    updateGearSummary();
  });

  targetInput.addEventListener("input", () => {
    gearState.target = Number(targetInput.value);
    saveGearState();
    updateGearSummary();
  });

  searchInput.addEventListener("input", renderGearCatalog);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveFilter(button.dataset.gearFilter));
    button.setAttribute("aria-pressed", String(button.dataset.gearFilter === activeGearFilter));
  });

  document.querySelector("#gear-essentials").addEventListener("click", () => {
    gearState.checked = packingItems.filter((item) => item.essential).map((item) => item.id);
    saveGearState();
    renderGearCatalog();
    updateGearSummary();
  });

  document.querySelector("#gear-recommended").addEventListener("click", () => {
    const suggestedIds = packingItems.filter(getItemRecommendation).map((item) => item.id);
    gearState.checked = [...new Set([...gearState.checked, ...suggestedIds])];
    saveGearState();
    renderGearCatalog();
    updateGearSummary();
  });

  document.querySelector("#gear-print").addEventListener("click", () => window.print());

  document.querySelector("#gear-reset").addEventListener("click", () => {
    const shouldReset = window.confirm("¿Quieres reiniciar la lista y quitar los artículos marcados?");
    if (!shouldReset) return;

    gearState = initialGearState();
    seasonSelect.value = gearState.season;
    terrainSelect.value = gearState.terrain;
    targetInput.value = String(gearState.target);
    searchInput.value = "";
    setActiveFilter("all");
    saveGearState();
    updateGearSummary();
  });
}

initialiseGearControls();
renderGearCatalog();
updateGearSummary();
