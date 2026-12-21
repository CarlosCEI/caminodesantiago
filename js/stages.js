const stageRoutes = {
  frances: {
    label: "Camino Francés · tramo gallego",
    stages: [
      ["O Cebreiro → Triacastela", 21.8, "alta", "Puerto do Poio y descenso hacia el valle."],
      ["Triacastela → Sarria · San Xil", 18, "media", "Variante directa por San Xil."],
      ["Triacastela → Sarria · Samos", 25.1, "alta", "Variante por Samos y su monasterio."],
      ["Sarria → Portomarín", 22.2, "media", "Barbadelo, Ferreiros y el río Miño."],
      ["Portomarín → Palas de Rei", 25, "media", "Ascenso hacia la sierra de Ligonde."],
      ["Palas de Rei → Melide", 14.6, "fácil", "Tramo rural hasta el encuentro con el Primitivo."],
      ["Melide → Arzúa", 14.3, "fácil", "Boente, Ribadiso y el río Iso."],
      ["Arzúa → Arca (O Pino)", 18.5, "media", "Santa Irene y caminos rurales."],
      ["Arca (O Pino) → Santiago", 20.2, "media", "Monte do Gozo y entrada en Compostela."],
    ],
  },
  norte: {
    label: "Camino del Norte · tramo gallego",
    stages: [
      ["Ribadeo → Vilanova de Lourenzá", 27.9, "alta", "Puede elegirse una variante costera por Trabada."],
      ["Santiago de Abres → Mondoñedo", 31.1, "alta", "Variante interior publicada por Turismo de Galicia."],
      ["Vilanova de Lourenzá → Abadín", 21.5, "media", "Paso por Mondoñedo y el valle de Lourenzá."],
      ["Abadín → Vilalba", 20.3, "media", "Etapa de perfil tendido por Terra Chá."],
      ["Vilalba → Baamonde", 19.1, "media", "Sendas y caminos rurales lucenses."],
      ["Baamonde → Sobrado dos Monxes", 40.3, "alta", "Jornada larga; puede dividirse con una parada intermedia."],
      ["Sobrado dos Monxes → Arzúa", 21.9, "media", "Monasterio de Sobrado y confluencia con el Francés."],
      ["Arzúa → Arca (O Pino)", 18.5, "media", "Tramo compartido con el Camino Francés."],
      ["Arca (O Pino) → Santiago", 20.2, "media", "Tramo compartido con el Camino Francés."],
    ],
  },
  primitivo: {
    label: "Camino Primitivo · tramo gallego",
    stages: [
      ["O Acevo → Paradavella", 24.5, "alta", "Dos alternativas: A Fonsagrada o A Proba de Burón."],
      ["Paradavella → Castroverde", 19.6, "media", "Descenso a O Cádavo y ascenso a A Vaqueriza."],
      ["Castroverde → Lugo", 22, "media", "Entrada en la ciudad por el Camino Primitivo."],
      ["Lugo → San Romao da Retorta", 18.8, "media", "Salida de Lugo hacia la Terra Chá."],
      ["San Romao da Retorta → Melide", 28.2, "alta", "Cruza la sierra do Careón y enlaza con el Francés."],
      ["Melide → Arzúa", 14.3, "fácil", "Tramo compartido con el Camino Francés."],
      ["Arzúa → Arca (O Pino)", 18.5, "media", "Tramo compartido con el Camino Francés."],
      ["Arca (O Pino) → Santiago", 20.2, "media", "Tramo compartido con el Camino Francés."],
    ],
  },
  ingles: {
    label: "Camino Inglés · variantes desde Ferrol y A Coruña",
    stages: [
      ["Ferrol → Neda", 15.4, "fácil", "Inicio histórico del itinerario desde Ferrol."],
      ["Neda → Bruma", 22.07, "media", "Tramo publicado por Turismo de Galicia."],
      ["Miño → Bruma", 34.8, "alta", "Jornada larga; conviene revisar opciones de parada."],
      ["A Coruña → Bruma", 32.75, "alta", "Variante desde A Coruña, más corta en total."],
      ["Bruma → Sigüeiro", 24.2, "media", "Sendas rurales hasta el río Tambre."],
      ["Sigüeiro → Santiago", 16.07, "fácil", "Entrada final a Santiago de Compostela."],
    ],
  },
  portugues: {
    label: "Camino Portugués · interior",
    stages: [
      ["Tui → O Porriño", 18.1, "media", "Cruce del Miño y salida por el bosque de A Ribeira."],
      ["O Porriño → Redondela", 15, "fácil", "Bosque y llegada a la ría de Vigo."],
      ["Redondela → Pontevedra", 19.6, "media", "Puente Sampaio y entrada en Pontevedra."],
      ["Pontevedra → Caldas de Reis", 22.8, "media", "Bosques y aldeas de la comarca de Barro."],
      ["Caldas de Reis → Padrón", 18.6, "media", "Cruce de los valles de los ríos Umia y Ulla."],
      ["Padrón → Santiago", 25.2, "media", "Iria Flavia y llegada a Compostela."],
    ],
  },
  costa: {
    label: "Camino Portugués de la Costa",
    stages: [
      ["A Guarda → Oia", 16.7, "fácil", "Entrada a Galicia desde Caminha y recorrido litoral."],
      ["Oia → Baiona", 18.7, "media", "Monasterio de Oia y costa hasta Baiona."],
      ["Baiona → Vigo", 25, "media", "Por Nigrán y el área metropolitana de Vigo."],
      ["Vigo → Redondela", 16, "media", "La ruta costera se une al trazado interior."],
      ["Redondela → Pontevedra", 19.6, "media", "Tramo compartido con el Portugués interior."],
      ["Pontevedra → Caldas de Reis", 22.8, "media", "Tramo compartido con el Portugués interior."],
      ["Caldas de Reis → Padrón", 18.6, "media", "Tramo compartido con el Portugués interior."],
      ["Padrón → Santiago", 25.2, "media", "Última etapa por Iria Flavia y Compostela."],
    ],
  },
  plata: {
    label: "Vía de la Plata / Camino Mozárabe · alternativas gallegas",
    stages: [
      ["Lubián–A Canda → A Gudiña", 26.5, "alta", "Entrada a Galicia por el puerto de A Canda."],
      ["A Gudiña → Verín", 41.1, "alta", "Itinerario por Verín; jornada larga que admite división."],
      ["Verín → Xinzo de Limia", 36.2, "alta", "Variante por Verín, con opciones intermedias."],
      ["Xinzo de Limia → Allariz", 20.7, "media", "Tramo de llanura hacia Allariz."],
      ["Allariz → Ourense", 22, "media", "Descenso hacia la ciudad de Ourense."],
      ["Ourense → Cea", 22.8, "media", "Dos variantes para salir de Ourense."],
      ["Cea → Dozón", 15.6, "fácil", "Oseira y la comarca de Cea."],
      ["Dozón → Bendoiro", 20, "media", "Tramo orientativo; confirma la variante seleccionada."],
      ["Bendoiro → Outeiro", 53.8, "alta", "Distancia publicada para este segmento; planifica paradas."],
      ["Outeiro → Santiago", 16.6, "fácil", "Entrada a Compostela por el entorno del río Ulla."],
      ["A Gudiña → Laza", 34, "alta", "Alternativa de Laza; distancia aproximada según trazado."],
      ["Laza → Vilar de Barrio", 19, "media", "Ascenso por Soutelo Verde y Alberguería."],
      ["Vilar de Barrio → Ourense", 35.9, "alta", "Alternativa de Laza hasta Ourense."],
    ],
  },
  invierno: {
    label: "Camino de Invierno",
    stages: [
      ["Ponferrada → O Barco de Valdeorras", 53.5, "alta", "La guía oficial muestra una jornada larga con alternativas."],
      ["O Barco de Valdeorras → A Rúa", 13.4, "fácil", "Tramo corto por el valle del Sil."],
      ["A Rúa → Quiroga", 26, "media", "Distancia orientativa; revisa la división que seguirás."],
      ["Quiroga → Monforte de Lemos", 35.2, "alta", "Ribeira Sacra y valle del río Lor."],
      ["Monforte de Lemos → Chantada", 30.9, "alta", "Viñedos y paisajes del valle del Miño."],
      ["Chantada → Rodeiro", 33.8, "alta", "Cruce del Monte Faro."],
      ["Rodeiro → Bendoiro", 26.8, "media", "Tramo por la comarca del Deza."],
      ["Bendoiro → Outeiro", 53.8, "alta", "Segmento publicado con posibles paradas intermedias."],
      ["Outeiro → Santiago", 16.6, "fácil", "Último tramo hasta la Catedral."],
    ],
  },
  fisterra: {
    label: "Camino de Fisterra y Muxía",
    stages: [
      ["Santiago → Negreira", 20.9, "media", "Salida de Compostela y paso por Ponte Maceira."],
      ["Negreira → Olveiroa", 34, "alta", "Etapa larga por la comarca de Xallas."],
      ["Olveiroa → Fisterra", 33.5, "alta", "Tramo final hacia el cabo de Fisterra."],
      ["Olveiroa → Muxía", 32.5, "alta", "Alternativa hacia el santuario da Virxe da Barca."],
      ["Fisterra → Muxía", 29, "alta", "Enlace entre los dos finales de la Costa da Morte."],
    ],
  },
  madrid: {
    label: "Camino de Madrid · hasta Sahagún",
    stages: [
      ["Madrid → Tres Cantos", 25, "media", "Inicio en Madrid de los Austrias."],
      ["Tres Cantos → Manzanares el Real", 22, "media", "Cruce de la sierra madrileña."],
      ["Manzanares el Real → Cercedilla", 30, "alta", "Etapa de montaña y desnivel."],
      ["Cercedilla → Segovia", 30, "alta", "Puerto de la Fuenfría y descenso a Segovia."],
      ["Segovia → Santa María la Real de Nieva", 30, "alta", "Salida por la campiña segoviana."],
      ["Santa María la Real de Nieva → Coca", 21, "media", "Campos y pinares de la llanura."],
      ["Coca → Alcazarén", 34, "alta", "Tramo largo por pinares y Tierra de Pinares."],
      ["Alcazarén → Simancas", 33, "alta", "Camino hacia el valle del Duero."],
      ["Simancas → Peñaflor de Hornija", 28, "alta", "Cruce de la provincia de Valladolid."],
      ["Peñaflor de Hornija → Medina de Rioseco", 27, "alta", "Montes Torozos y Tierra de Campos."],
      ["Medina de Rioseco → Cuenca de Campos", 24, "media", "Etapa por la llanura castellana."],
      ["Cuenca de Campos → Santervás de Campos", 27, "alta", "Tramo rural de Tierra de Campos."],
      ["Santervás de Campos → Sahagún", 17, "fácil", "En Sahagún enlaza con el Camino Francés."],
    ],
  },
};

const stageSelect = document.querySelector("#stage-filter");
const stageSearch = document.querySelector("#stage-search");
const stageList = document.querySelector("#stage-list");
const stageSummary = document.querySelector("#stage-summary");

function renderStages() {
  if (!stageSelect || !stageList || !stageSummary) return;

  const selectedRoute = stageSelect.value;
  const searchTerm = stageSearch.value.trim().toLocaleLowerCase("es");
  const allStages = Object.entries(stageRoutes).flatMap(([routeId, route]) =>
    route.stages.map(([title, distance, difficulty, detail]) => ({
      routeId,
      routeName: route.label,
      title,
      distance,
      difficulty,
      detail,
    })),
  );

  const visibleStages = allStages.filter((stage) => {
    const matchesRoute = !selectedRoute || stage.routeId === selectedRoute;
    const searchableText = `${stage.title} ${stage.routeName} ${stage.detail}`.toLocaleLowerCase("es");

    return matchesRoute && searchableText.includes(searchTerm);
  });

  stageList.innerHTML = visibleStages.map((stage, index) => `
    <article class="stage" data-route="${stage.routeId}">
      <span class="stage-no">${String(index + 1).padStart(2, "0")}</span>
      <div class="stage-name">
        <h3>${stage.title}</h3>
        <p>${stage.routeName} · ${stage.detail}</p>
      </div>
      <span class="stage-km">${stage.distance.toLocaleString("es-ES")} km</span>
      <span class="difficulty difficulty--${stage.difficulty}">${stage.difficulty}</span>
      <span class="stage-arrow" aria-hidden="true">↗</span>
    </article>
  `).join("");

  const routeLabel = selectedRoute ? stageRoutes[selectedRoute].label : "Todos los caminos";
  stageSummary.textContent = `${visibleStages.length} etapas · ${routeLabel}`;
}

stageSelect?.addEventListener("change", renderStages);
stageSearch?.addEventListener("input", renderStages);
renderStages();
