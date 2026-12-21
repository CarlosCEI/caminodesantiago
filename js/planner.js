const journeyOptions = {
  frances: {
    name: "Camino Francés",
    starts: [
      { id: "roncesvalles", name: "Roncesvalles · Navarra", distance: 780, places: ["Roncesvalles", "Pamplona", "Logroño", "Burgos", "León", "Astorga", "Ponferrada", "O Cebreiro", "Sarria", "Santiago"] },
      { id: "sarria", name: "Sarria · Galicia", distance: 115, places: ["Sarria", "Portomarín", "Palas de Rei", "Melide", "Arzúa", "Santiago"] },
      { id: "somport", name: "Somport · Aragón", distance: 820, places: ["Somport", "Jaca", "Puente la Reina", "Logroño", "Burgos", "León", "Ponferrada", "Santiago"] },
    ],
    seasons: "Primavera y otoño suelen ofrecer temperaturas más suaves; comprueba el tiempo en montaña.",
  },
  norte: {
    name: "Camino del Norte",
    starts: [
      { id: "irun", name: "Irún · País Vasco", distance: 825, places: ["Irún", "San Sebastián", "Bilbao", "Santander", "Gijón", "Ribadeo", "Vilalba", "Arzúa", "Santiago"] },
      { id: "ribadeo", name: "Ribadeo · Galicia", distance: 190, places: ["Ribadeo", "Lourenzá", "Abadín", "Vilalba", "Sobrado", "Arzúa", "Santiago"] },
    ],
    seasons: "En el litoral, cuenta con lluvia y viento cambiantes durante todo el año.",
  },
  primitivo: {
    name: "Camino Primitivo",
    starts: [
      { id: "oviedo", name: "Oviedo · Asturias", distance: 320, places: ["Oviedo", "Grado", "Tineo", "Grandas de Salime", "A Fonsagrada", "Lugo", "Melide", "Arzúa", "Santiago"] },
      { id: "lugo", name: "Lugo · Galicia", distance: 100, places: ["Lugo", "San Romao da Retorta", "Melide", "Arzúa", "Santiago"] },
    ],
    seasons: "El perfil es montañoso. Revisa desniveles, barro y previsión antes de cada etapa.",
  },
  portugues: {
    name: "Camino Portugués · interior",
    starts: [
      { id: "lisboa", name: "Lisboa · Portugal", distance: 620, places: ["Lisboa", "Coímbra", "Porto", "Tui", "Pontevedra", "Padrón", "Santiago"] },
      { id: "porto", name: "Porto · Portugal", distance: 240, places: ["Porto", "Barcelos", "Ponte de Lima", "Tui", "Redondela", "Pontevedra", "Santiago"] },
      { id: "tui", name: "Tui · Galicia", distance: 119, places: ["Tui", "O Porriño", "Redondela", "Pontevedra", "Caldas de Reis", "Padrón", "Santiago"] },
    ],
    seasons: "En meses cálidos, programa las horas de marcha y el agua con antelación.",
  },
  costa: {
    name: "Camino Portugués · costa",
    starts: [
      { id: "porto-coast", name: "Porto · Portugal", distance: 270, places: ["Porto", "Viana do Castelo", "Caminha", "A Guarda", "Baiona", "Vigo", "Pontevedra", "Padrón", "Santiago"] },
      { id: "guarda", name: "A Guarda · Galicia", distance: 163, places: ["A Guarda", "Oia", "Baiona", "Vigo", "Redondela", "Pontevedra", "Padrón", "Santiago"] },
    ],
    seasons: "El viento y la lluvia costera pueden cambiar el esfuerzo de la etapa.",
  },
  ingles: {
    name: "Camino Inglés",
    starts: [
      { id: "ferrol", name: "Ferrol · Galicia", distance: 112.5, places: ["Ferrol", "Neda", "Pontedeume", "Betanzos", "Bruma", "Sigüeiro", "Santiago"] },
      { id: "coruna", name: "A Coruña · Galicia", distance: 73, places: ["A Coruña", "Bruma", "Sigüeiro", "Santiago"] },
    ],
    seasons: "La salida desde A Coruña es más corta. Contrasta los requisitos de acreditación.",
  },
  plata: {
    name: "Vía de la Plata / Camino Mozárabe",
    starts: [
      { id: "seville", name: "Sevilla · Andalucía", distance: 1000, places: ["Sevilla", "Mérida", "Cáceres", "Salamanca", "Zamora", "A Gudiña", "Ourense", "Lalín", "Santiago"] },
      { id: "ourense", name: "Ourense · Galicia", distance: 107, places: ["Ourense", "Cea", "Dozón", "Lalín", "Silleda", "Outeiro", "Santiago"] },
    ],
    seasons: "En la meseta puede haber calor intenso y tramos largos entre servicios.",
  },
  invierno: {
    name: "Camino de Invierno",
    starts: [
      { id: "ponferrada", name: "Ponferrada · El Bierzo", distance: 220, places: ["Ponferrada", "O Barco", "A Rúa", "Quiroga", "Monforte", "Chantada", "Rodeiro", "Lalín", "Santiago"] },
    ],
    seasons: "Revisa el estado de los caminos, el pronóstico y los servicios abiertos fuera de temporada.",
  },
  fisterra: {
    name: "Fisterra y Muxía",
    starts: [
      { id: "santiago-fisterra", name: "Santiago · prolongación", distance: 90, places: ["Santiago", "Negreira", "Olveiroa", "Cee", "Fisterra"] },
      { id: "santiago-muxia", name: "Santiago · variante Muxía", distance: 87.5, places: ["Santiago", "Negreira", "Olveiroa", "Dumbría", "Muxía"] },
    ],
    seasons: "Esta prolongación comienza en Santiago; puedes elegir Fisterra, Muxía o enlazar ambos destinos.",
  },
  madrid: {
    name: "Camino de Madrid",
    starts: [
      { id: "madrid", name: "Madrid · hasta Santiago", distance: 676, places: ["Madrid", "Tres Cantos", "Manzanares el Real", "Cercedilla", "Segovia", "Coca", "Simancas", "Medina de Rioseco", "Sahagún", "León", "O Cebreiro", "Santiago"] },
      { id: "sahagun", name: "Sahagún · enlace con el Francés", distance: 360, places: ["Sahagún", "León", "Astorga", "Ponferrada", "O Cebreiro", "Sarria", "Arzúa", "Santiago"] },
    ],
    seasons: "El itinerario cruza la sierra y la meseta; revisa desnivel y servicios por tramo.",
  },
};

const plannerStorageKey = "camino-santiago-trip-plan-v2";
const form = document.querySelector("#planner-form");
const routeInput = document.querySelector("#route-select");
const startInput = document.querySelector("#start-select");
const modeInput = document.querySelector("#travel-mode");
const daysInput = document.querySelector("#trip-days");
const restInput = document.querySelector("#rest-days");
const paceInput = document.querySelector("#daily-pace");
const dateInput = document.querySelector("#departure-date");
const budgetInput = document.querySelector("#daily-budget");
const resultPanel = document.querySelector("#planner-result");
const formMessage = document.querySelector("#planner-form-message");

function getSelectedRoute() {
  return journeyOptions[routeInput.value] || journeyOptions.frances;
}

function updateStartOptions(preferredStart) {
  const route = getSelectedRoute();
  startInput.innerHTML = route.starts
    .map((start) => `<option value="${start.id}">${start.name} · ≈ ${start.distance.toLocaleString("es-ES")} km</option>`)
    .join("");

  if (preferredStart && route.starts.some((start) => start.id === preferredStart)) {
    startInput.value = preferredStart;
  }
}

function getSelectedStart() {
  const route = getSelectedRoute();
  return route.starts.find((start) => start.id === startInput.value) || route.starts[0];
}

function updatePaceControl(keepCurrent = true) {
  const limits = {
    walk: { max: 35, suggested: 24, unit: "km" },
    bike: { max: 100, suggested: 60, unit: "km" },
    horse: { max: 60, suggested: 35, unit: "km" },
  }[modeInput.value];
  const previousPace = Number(paceInput.value);

  paceInput.max = String(limits.max);
  if (!keepCurrent || previousPace > limits.max) paceInput.value = String(limits.suggested);
  document.querySelector("#daily-pace-value").textContent = `${paceInput.value} ${limits.unit}`;
}

function readFormState() {
  return {
    route: routeInput.value,
    start: startInput.value,
    mode: modeInput.value,
    days: daysInput.value,
    rest: restInput.value,
    pace: paceInput.value,
    date: dateInput.value,
    budget: budgetInput.value,
  };
}

function savePlannerState(extra = {}) {
  try {
    localStorage.setItem(plannerStorageKey, JSON.stringify({ ...readFormState(), ...extra }));
    document.querySelector("#planner-save-status")?.classList.add("is-saved");
  } catch {
    document.querySelector("#planner-save-status").textContent = "El guardado local no está disponible en este navegador";
  }
}

function restorePlannerState() {
  try {
    const saved = JSON.parse(localStorage.getItem(plannerStorageKey));
    if (!saved) return null;

    routeInput.value = journeyOptions[saved.route] ? saved.route : "frances";
    updateStartOptions(saved.start);
    modeInput.value = ["walk", "bike", "horse"].includes(saved.mode) ? saved.mode : "walk";
    daysInput.value = saved.days || "35";
    restInput.value = saved.rest ?? "2";
    paceInput.value = saved.pace || "24";
    dateInput.value = saved.date || "";
    budgetInput.value = saved.budget || "65";
    updatePaceControl(true);
    return saved;
  } catch {
    return null;
  }
}

function formatDistance(distance) {
  return `${distance.toLocaleString("es-ES", { maximumFractionDigits: 1 })} km`;
}

function formatDate(dateString, offsetDays) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + offsetDays);
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(date);
}

function planDays(start, walkingDays, restDays, departureDate) {
  const calendar = [];
  let restAdded = 0;
  let calendarDay = 0;
  const restAfter = restDays
    ? Array.from({ length: restDays }, (_, index) => Math.ceil((walkingDays * (index + 1)) / (restDays + 1)))
    : [];

  for (let walkingDay = 1; walkingDay <= walkingDays; walkingDay += 1) {
    const firstIndex = Math.floor(((walkingDay - 1) / walkingDays) * (start.places.length - 1));
    const nextIndex = Math.min(start.places.length - 1, Math.max(firstIndex + 1, Math.ceil((walkingDay / walkingDays) * (start.places.length - 1))));
    const from = start.places[firstIndex];
    const to = start.places[nextIndex];
    const distance = start.distance / walkingDays;

    calendar.push({
      type: "walk",
      day: calendarDay + 1,
      title: `${from} → ${to}`,
      distance,
      date: formatDate(departureDate, calendarDay),
    });
    calendarDay += 1;

    if (restAfter.includes(walkingDay) && restAdded < restDays) {
      calendar.push({
        type: "rest",
        day: calendarDay + 1,
        title: "Día de descanso y reajuste",
        distance: 0,
        date: formatDate(departureDate, calendarDay),
      });
      restAdded += 1;
      calendarDay += 1;
    }
  }

  return calendar;
}

function assessPlan(averageDistance, pace, walkingDays, requiredWalkingDays) {
  if (walkingDays < requiredWalkingDays) {
    return {
      status: "RITMO EXIGENTE",
      className: "is-tight",
      message: `Con tu objetivo de ${pace} km por día, calcula unos ${requiredWalkingDays} días de marcha. Tu propuesta concentra el recorrido en ${walkingDays} jornadas.`,
    };
  }

  if (averageDistance < pace * 0.7) {
    return {
      status: "RITMO TRANQUILO",
      className: "is-easy",
      message: "Tu propuesta deja margen para paradas, visitas y cambios de ritmo. Reparte las etapas según el terreno.",
    };
  }

  return {
    status: "RITMO EQUILIBRADO",
    className: "is-balanced",
    message: "La media encaja con tu objetivo. Ajusta cada jornada al desnivel, los servicios y cómo te encuentres.",
  };
}

function generateItinerary() {
  const route = getSelectedRoute();
  const start = getSelectedStart();
  const totalDays = Number(daysInput.value);
  const restDays = Number(restInput.value);
  const pace = Number(paceInput.value);
  const budgetPerDay = Number(budgetInput.value || 0);
  const walkingDays = totalDays - restDays;

  if (!Number.isFinite(totalDays) || totalDays < 1 || restDays >= totalDays) {
    formMessage.textContent = "Necesitas reservar al menos un día para caminar. Ajusta los días de descanso o el tiempo disponible.";
    formMessage.hidden = false;
    resultPanel.hidden = true;
    return;
  }

  formMessage.hidden = true;
  const averageDistance = start.distance / walkingDays;
  const requiredWalkingDays = Math.ceil(start.distance / pace);
  const expectedTotalDays = requiredWalkingDays + restDays;
  const assessment = assessPlan(averageDistance, pace, walkingDays, requiredWalkingDays);
  const calendar = planDays(start, walkingDays, restDays, dateInput.value);
  const totalBudget = budgetPerDay * totalDays;
  const percentOfGoal = Math.min(Math.round((averageDistance / pace) * 100), 100);
  const modeName = { walk: "A pie", bike: "En bicicleta", horse: "A caballo" }[modeInput.value];
  const walkingLabel = walkingDays === 1 ? "día de marcha" : "días de marcha";

  resultPanel.innerHTML = `
    <div class="itinerary-heading">
      <div>
        <div class="eyebrow"><span class="dot"></span>02 / PROPUESTA DE ITINERARIO</div>
        <h2>${route.name}</h2>
        <p>${start.name} · ${modeName} · ${formatDistance(start.distance)}</p>
      </div>
      <span class="plan-status ${assessment.className}">${assessment.status}</span>
    </div>

    <div class="itinerary-stats">
      <div class="itinerary-stat"><span>JORNADAS DE MARCHA</span><strong>${walkingDays}</strong><small>${restDays} ${restDays === 1 ? "descanso" : "descansos"}</small></div>
      <div class="itinerary-stat"><span>MEDIA POR JORNADA</span><strong>${averageDistance.toLocaleString("es-ES", { maximumFractionDigits: 1 })}<small> km</small></strong><small>Objetivo: ${pace} km</small></div>
      <div class="itinerary-stat"><span>DÍAS A TU RITMO</span><strong>${requiredWalkingDays}</strong><small>+ ${restDays} descanso(s) · ${expectedTotalDays} días</small></div>
      <div class="itinerary-stat"><span>PRESUPUESTO BASE</span><strong>€${totalBudget.toLocaleString("es-ES")}</strong><small>€${budgetPerDay} × ${totalDays} días</small></div>
    </div>

    <div class="plan-load-meter">
      <div class="plan-load-copy"><span class="eyebrow">ESFUERZO DIARIO VS. TU OBJETIVO</span><span>${percentOfGoal}%</span></div>
      <div class="plan-load-track"><span style="width: ${percentOfGoal}%"></span><i></i></div>
      <p>${assessment.message}</p>
    </div>

    <div class="itinerary-detail-grid">
      <section class="itinerary-timeline">
        <div class="itinerary-subhead"><div><div class="eyebrow">CALENDARIO PROPUESTO</div><h3>Un día cada vez.</h3></div><span>${calendar.length} DÍAS</span></div>
        <div class="timeline-list">
          ${calendar.map(renderCalendarDay).join("")}
        </div>
      </section>
      <aside class="itinerary-side">
        <div class="itinerary-advice-card">
          <div class="eyebrow">LECTURA DE RUTA</div>
          <h3>${route.name}</h3>
          <p>${route.seasons}</p>
          <div class="itinerary-advice-line"><b>Salida</b><span>${start.name}</span></div>
          <div class="itinerary-advice-line"><b>Llegada</b><span>${start.places.at(-1)}</span></div>
          <div class="itinerary-advice-line"><b>Presupuesto</b><span>Orientativo; no incluye viaje ni equipo</span></div>
        </div>
        <p class="notice">Las jornadas se reparten matemáticamente: no sustituyen a una guía de etapas. Confirma los puntos de parada, el desnivel y los alojamientos para tu trazado.</p>
      </aside>
    </div>

    <div class="itinerary-result-actions">
      <span class="save-status is-saved"><i></i> Borrador guardado en este navegador</span>
      <div>
        <button id="planner-copy" class="button outline small" type="button">Copiar resumen</button>
        <button id="planner-print" class="button small" type="button">Imprimir itinerario</button>
      </div>
    </div>
  `;

  resultPanel.hidden = false;
  savePlannerState({ generated: true });
  document.querySelector("#planner-copy").addEventListener("click", copyItinerarySummary);
  document.querySelector("#planner-print").addEventListener("click", () => window.print());
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCalendarDay(day) {
  if (day.type === "rest") {
    return `
      <article class="timeline-day timeline-day--rest">
        <span class="timeline-day-index">R</span>
        <div class="timeline-day-main"><h4>${day.title}</h4><p>Recupera, hidrátate y revisa el equipo.</p></div>
        <span class="timeline-day-distance">PAUSA</span>
        ${day.date ? `<time>${day.date}</time>` : ""}
      </article>
    `;
  }

  return `
    <article class="timeline-day">
      <span class="timeline-day-index">${String(day.day).padStart(2, "0")}</span>
      <div class="timeline-day-main"><h4>${day.title}</h4><p>Etapa orientativa · confirma el trazado local.</p></div>
      <span class="timeline-day-distance">${day.distance.toLocaleString("es-ES", { maximumFractionDigits: 1 })} km</span>
      ${day.date ? `<time>${day.date}</time>` : ""}
    </article>
  `;
}

async function copyItinerarySummary() {
  const route = getSelectedRoute();
  const start = getSelectedStart();
  const average = start.distance / (Number(daysInput.value) - Number(restInput.value));
  const summary = `${route.name} desde ${start.name}: ${formatDistance(start.distance)}, ${daysInput.value} días, ${restInput.value} descansos, media ${average.toLocaleString("es-ES", { maximumFractionDigits: 1 })} km por jornada.`;

  try {
    await navigator.clipboard.writeText(summary);
    document.querySelector(".toast").textContent = "Resumen copiado";
  } catch {
    document.querySelector(".toast").textContent = "No se pudo copiar el resumen";
  }

  document.querySelector(".toast").classList.add("show");
  window.setTimeout(() => document.querySelector(".toast").classList.remove("show"), 2400);
}

function preparePlanner() {
  updateStartOptions();
  const saved = restorePlannerState();
  const query = new URLSearchParams(window.location.search);
  const requestedRoute = query.get("route");
  const requestedDays = Number(query.get("days"));

  if (requestedRoute && journeyOptions[requestedRoute]) {
    routeInput.value = requestedRoute;
    updateStartOptions(query.get("start"));
  }

  if (Number.isFinite(requestedDays) && requestedDays >= 1 && requestedDays <= 90) {
    daysInput.value = String(requestedDays);
  }

  if (!saved) {
    updatePaceControl(false);
    updateStartOptions();
  }

  routeInput.addEventListener("change", () => {
    updateStartOptions();
    savePlannerState();
    if (!resultPanel.hidden) generateItinerary();
  });

  modeInput.addEventListener("change", () => {
    updatePaceControl(true);
    savePlannerState();
    if (!resultPanel.hidden) generateItinerary();
  });

  startInput.addEventListener("change", () => {
    savePlannerState();
    if (!resultPanel.hidden) generateItinerary();
  });

  [daysInput, restInput, paceInput, dateInput, budgetInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input === paceInput) document.querySelector("#daily-pace-value").textContent = `${paceInput.value} km`;
      savePlannerState();
      if (!resultPanel.hidden && input !== dateInput) generateItinerary();
      if (!resultPanel.hidden && input === dateInput) generateItinerary();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    generateItinerary();
  });

  if (saved?.generated || requestedRoute || requestedDays) {
    generateItinerary();
  }
}

preparePlanner();
