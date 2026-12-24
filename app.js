// ByteBall · Paquetes: la lista, COPIAR ENLACE, DESCARGAR, DENUNCIAR y SUBIR, contra la aplicación web
// de Apps Script (config.js). Sin dependencias.
(function () {
  "use strict";

  var SCRIPT = (window.BYTEBALL_PACKS && window.BYTEBALL_PACKS.scriptUrl) || "";
  var MAX_BYTES = 20 * 1024 * 1024;

  var TEXT = {
    es: {
      title: "Paquetes",
      lead: "Datos, temporadas pasadas, ligas y formaciones hechos por la comunidad.",
      howto_title: "Cómo instalar un paquete",
      howto_1: "Elige un paquete y pulsa COPIAR ENLACE.",
      howto_2: "En ByteBall: EDITOR → PAQUETES → DESDE UN ENLACE.",
      howto_3: "Pega el enlace, acepta y elige si va a un perfil nuevo o al que usas.",
      search: "Buscar paquetes...",
      upload_button: "SUBIR UN PAQUETE",
      loading: "Cargando paquetes...",
      empty: "Aún no hay paquetes aquí. ¡Sube el primero!",
      no_results: "Ningún paquete coincide con la búsqueda.",
      load_failed: "No se pudo cargar la lista. Inténtalo de nuevo en un rato.",
      not_ready: "La página se está preparando: pronto podrás ver y subir paquetes.",
      terms: "Condiciones y retirada de contenido",
      terms_short: "condiciones",
      footer_note: "Solo datos por ahora: escudos y audio, próximamente.",
      tab_all: "TODOS",
      tab_oficial: "OFICIALES",
      cat_temporadas: "Temporadas pasadas",
      cat_equipos: "Equipos y ligas",
      cat_comunidad: "Comunidad",
      tab_escudos: "ESCUDOS",
      tab_audio: "AUDIO",
      soon: "PRÓXIMAMENTE",
      soon_escudos: "Los paquetes de escudos llegarán pronto.",
      soon_audio: "Los paquetes de música y sonidos llegarán pronto.",
      official: "OFICIAL",
      by: "por",
      downloads: "descargas",
      contents_data: "Datos: %s cambios",
      contents_formations: "Formaciones: %s",
      copy_link: "COPIAR ENLACE",
      download: "DESCARGAR",
      report: "DENUNCIAR",
      copied: "¡Enlace copiado! Pégalo en DESDE UN ENLACE",
      copy_manual: "Copia este enlace:",
      download_failed: "No se pudo descargar ahora mismo.",
      upload_title: "Subir un paquete",
      upload_hint: "Crea el paquete en ByteBall (EDITOR → PAQUETES → CREAR PAQUETE): queda en Descargas/ByteBall/paquetes. Por ahora solo se aceptan paquetes con datos y formaciones.",
      field_file: "Archivo .bytepack",
      field_name: "Nombre del paquete",
      field_author: "Autor",
      field_description: "Descripción",
      field_category: "Sección",
      field_accept: "Tengo derecho a compartir este paquete y acepto las",
      close: "CERRAR",
      send: "SUBIR",
      uploading: "Subiendo... (puede tardar un poco)",
      uploaded: "¡Listo! Tu paquete ya está publicado. Este es su enlace:",
      report_title: "Denunciar paquete",
      report_reason: "Motivo",
      reason_rights: "Infringe derechos (escudos, marcas, música...)",
      reason_inappropriate: "Contenido inapropiado u ofensivo",
      reason_broken: "No funciona o está dañado",
      reason_other: "Otro",
      report_details: "Detalles (si eres el titular de los derechos, dilo aquí)",
      report_send: "DENUNCIAR",
      reporting: "Enviando...",
      reported: "Gracias: la denuncia llegó y se revisará.",
      err_missing_fields: "Rellena el nombre y el autor.",
      err_terms: "Tienes que aceptar las condiciones.",
      err_bad_extension: "El archivo tiene que ser un .bytepack hecho con ByteBall.",
      err_too_big: "El paquete pesa demasiado (máximo 20 MB).",
      err_not_a_pack: "Ese archivo no es un paquete de ByteBall válido.",
      err_empty_pack: "El paquete no lleva datos ni formaciones.",
      err_audio_soon: "Los paquetes con música aún no se aceptan (próximamente). Créalo sin canciones.",
      err_images_soon: "Los paquetes con escudos aún no se aceptan (próximamente). Créalo sin escudos.",
      err_not_allowed: "El paquete lleva archivos que no se aceptan.",
      err_daily_limit: "Por hoy se llegó al límite. Inténtalo mañana.",
      err_busy: "Hay mucha gente subiendo ahora. Inténtalo en un momento.",
      err_not_found: "Ese paquete ya no está.",
      err_generic: "Algo falló. Inténtalo de nuevo en un rato.",
      err_bad_data: "Los datos del paquete no tienen la forma correcta. Créalo de nuevo con ByteBall.",
      from_game: "DESDE EL JUEGO",
      from_page: "DESDE LA PÁGINA",
      what_title: "Qué trae",
      sum_new_teams: "Equipos nuevos",
      sum_changed_teams: "Equipos cambiados",
      sum_players: "Jugadores cambiados: %s",
      sum_leagues: "Ligas",
      sum_stadiums: "Estadios: %s",
      sum_countries: "Países: %s",
      sum_competitions: "Copas: %s",
      sum_formations: "Formaciones",
      sum_squad: "%s jugadores",
      sum_more: "y %s más",
      field_names: { name: "nombre", short_name: "siglas", kits: "uniformes", crest_shape: "escudo", stadium: "estadio", league: "liga", country: "país", prestige: "prestigio", formation: "formación", roles: "capitán y lanzadores", lineup: "alineación", squad: "convocatoria", rest_of_world: "resto del mundo", players: "plantilla" },
      other_section: "¿OTRA SECCIÓN?",
      suggest_title: "¿En qué sección debería estar?",
      suggest_hint: "Cuando varias personas sugieren la misma sección, el paquete se mueve solo.",
      suggest_send: "SUGERIR",
      suggested: "¡Gracias por la sugerencia!",
      suggest_moved: "¡Hecho! El paquete ya está en su nueva sección.",
      upload_from_game: "También puedes subirlo desde el juego: al crear el paquete, SUBIR A LA PÁGINA (elige la sección y explica lo que trae solo).",
      delete_button: "ELIMINAR",
      delete_confirm: "¿Eliminar este paquete de la página? Ya no se podrá descargar.",
      deleted: "Paquete eliminado",
      yours: "TUYO",
      uploaded_owner: "Este navegador recuerda que es tuyo: desde aquí podrás eliminarlo cuando quieras.",
      err_bad_key: "No se pudo eliminar: este paquete no se subió desde este navegador.",
      votes: "%s votos",
      one_vote: "1 voto",
      no_votes: "Sin votos aún",
      rate_label: "Valóralo:",
      your_vote: "Tu voto:",
      rated: "¡Gracias por valorarlo!",
      sort_label: "Ordenar",
      sort_newest: "Más nuevos",
      sort_rating: "Mejor valorados",
      sort_downloads: "Más descargados",
      w_new_teams: ["1 equipo nuevo", "%s equipos nuevos"],
      w_changed_teams: ["Cambia 1 equipo", "Cambia %s equipos"],
      w_changed_nat: ["Cambia 1 selección", "Cambia %s selecciones"],
      w_players: ["1 jugador", "%s jugadores"],
      w_players_new: ["1 jugador nuevo", "%s jugadores nuevos"],
      w_players_changed: ["1 jugador cambiado", "%s jugadores cambiados"],
      w_leagues_new: ["1 liga nueva", "%s ligas nuevas"],
      w_leagues_changed: ["1 liga cambiada", "%s ligas cambiadas"],
      w_stadiums: ["1 estadio", "%s estadios"],
      w_countries: ["1 país", "%s países"],
      w_competitions: ["1 copa", "%s copas"],
      w_formations: ["1 formación", "%s formaciones"],
      see_details: "VER DETALLES",
      details_loading: "Cargando detalles...",
      details_failed: "No se pudieron cargar los detalles. Inténtalo de nuevo en un rato.",
      d_new_teams: "Equipos nuevos",
      d_changed_teams: "Equipos que cambia",
      d_players: "Jugadores que cambia",
      d_leagues: "Ligas",
      d_stadiums: "Estadios",
      d_countries: "Países",
      d_competitions: "Copas",
      d_formations: "Formaciones",
      d_credits: "Créditos y fuentes",
      d_rest_world: "Resto del mundo",
      d_new: "NUEVA",
      d_no_team: "Sin equipo",
      d_other: "Otros",
      d_show_more: "MOSTRAR %s MÁS",
      d_callups: "convocatoria de %s",
      d_starters: "En amarillo, el once titular · (C) capitán",
      d_license: "Licencia",
      d_sources: "Fuentes",
      d_fields: "Cambia",
      col_number: "Nº",
      col_name: "Nombre",
      col_pos: "Pos.",
      col_age: "Edad",
      col_ovr: "Media",
      positions: { POR: "POR", DEF: "DEF", MED: "MED", DEL: "DEL" },
      formats: { FUTBOL_11: "Fútbol 11", FUTBOL_7: "Fútbol 7", ARCADE_5: "Fútbol 5", STREET_5: "Callejero 5", STREET_5_MINI: "Callejero 5" },
      player_field_names: { name: "nombre", number: "dorsal", position: "puesto", team: "equipo", nationality: "nacionalidad", age: "edad", foot: "pie", height: "estatura", sex: "sexo", appearance: "aspecto", attributes: "atributos", traits: "rasgos" },
      key_title: "Tu llave para eliminarlo",
      key_hint: "Guárdala: con ella puedes eliminar el paquete desde otro navegador o teléfono (VER DETALLES → ELIMINAR CON MI LLAVE).",
      copy_key: "COPIAR LLAVE",
      key_copied: "Llave copiada",
      delete_with_key: "¿Lo subiste tú? ELIMINAR CON MI LLAVE",
      key_prompt: "Pega la llave que recibiste al subirlo:",
      keys_imported: "Llaves guardadas: desde este navegador puedes eliminar %s paquetes."
    },
    en: {
      title: "Packs",
      lead: "Data, past seasons, leagues and formations made by the community.",
      howto_title: "How to install a pack",
      howto_1: "Pick a pack and press COPY LINK.",
      howto_2: "In ByteBall: EDITOR → PACKS → FROM A LINK.",
      howto_3: "Paste the link, accept and choose a new profile or the one you use.",
      search: "Search packs...",
      upload_button: "UPLOAD A PACK",
      loading: "Loading packs...",
      empty: "No packs here yet. Upload the first one!",
      no_results: "No pack matches your search.",
      load_failed: "The list could not be loaded. Try again in a while.",
      not_ready: "The page is being set up: soon you will be able to browse and upload packs.",
      terms: "Terms and content removal",
      terms_short: "terms",
      footer_note: "Data only for now: crests and audio, coming soon.",
      tab_all: "ALL",
      tab_oficial: "OFFICIAL",
      cat_temporadas: "Past seasons",
      cat_equipos: "Teams and leagues",
      cat_comunidad: "Community",
      tab_escudos: "CRESTS",
      tab_audio: "AUDIO",
      soon: "COMING SOON",
      soon_escudos: "Crest packs are coming soon.",
      soon_audio: "Music and sound packs are coming soon.",
      official: "OFFICIAL",
      by: "by",
      downloads: "downloads",
      contents_data: "Data: %s changes",
      contents_formations: "Formations: %s",
      copy_link: "COPY LINK",
      download: "DOWNLOAD",
      report: "REPORT",
      copied: "Link copied! Paste it in FROM A LINK",
      copy_manual: "Copy this link:",
      download_failed: "The download is not available right now.",
      upload_title: "Upload a pack",
      upload_hint: "Create the pack in ByteBall (EDITOR → PACKS → CREATE PACK): it is saved in Downloads/ByteBall/paquetes. For now only packs with data and formations are accepted.",
      field_file: ".bytepack file",
      field_name: "Pack name",
      field_author: "Author",
      field_description: "Description",
      field_category: "Section",
      field_accept: "I have the right to share this pack and I accept the",
      close: "CLOSE",
      send: "UPLOAD",
      uploading: "Uploading... (it may take a moment)",
      uploaded: "Done! Your pack is published. This is its link:",
      report_title: "Report pack",
      report_reason: "Reason",
      reason_rights: "It infringes rights (crests, trademarks, music...)",
      reason_inappropriate: "Inappropriate or offensive content",
      reason_broken: "It does not work or is broken",
      reason_other: "Other",
      report_details: "Details (if you are the rights holder, say so here)",
      report_send: "REPORT",
      reporting: "Sending...",
      reported: "Thanks: the report arrived and will be reviewed.",
      err_missing_fields: "Fill in the name and the author.",
      err_terms: "You have to accept the terms.",
      err_bad_extension: "The file must be a .bytepack made with ByteBall.",
      err_too_big: "The pack is too big (20 MB max).",
      err_not_a_pack: "That file is not a valid ByteBall pack.",
      err_empty_pack: "The pack has no data or formations.",
      err_audio_soon: "Packs with music are not accepted yet (coming soon). Create it without songs.",
      err_images_soon: "Packs with crests are not accepted yet (coming soon). Create it without crests.",
      err_not_allowed: "The pack contains files that are not accepted.",
      err_daily_limit: "Today's limit was reached. Try again tomorrow.",
      err_busy: "Many people are uploading right now. Try again in a moment.",
      err_not_found: "That pack is no longer available.",
      err_generic: "Something went wrong. Try again in a while.",
      err_bad_data: "The pack data does not have the right shape. Create it again with ByteBall.",
      from_game: "FROM THE GAME",
      from_page: "FROM THE WEBSITE",
      what_title: "What it brings",
      sum_new_teams: "New teams",
      sum_changed_teams: "Changed teams",
      sum_players: "Changed players: %s",
      sum_leagues: "Leagues",
      sum_stadiums: "Stadiums: %s",
      sum_countries: "Countries: %s",
      sum_competitions: "Cups: %s",
      sum_formations: "Formations",
      sum_squad: "%s players",
      sum_more: "and %s more",
      field_names: { name: "name", short_name: "short name", kits: "kits", crest_shape: "crest", stadium: "stadium", league: "league", country: "country", prestige: "prestige", formation: "formation", roles: "captain and takers", lineup: "lineup", squad: "call-ups", rest_of_world: "rest of the world", players: "squad" },
      other_section: "OTHER SECTION?",
      suggest_title: "Which section should it be in?",
      suggest_hint: "When several people suggest the same section, the pack moves on its own.",
      suggest_send: "SUGGEST",
      suggested: "Thanks for the suggestion!",
      suggest_moved: "Done! The pack is now in its new section.",
      upload_from_game: "You can also upload it from the game: after creating the pack, UPLOAD TO THE WEBSITE (it picks the section and describes what it brings).",
      delete_button: "DELETE",
      delete_confirm: "Delete this pack from the website? It will no longer be downloadable.",
      deleted: "Pack deleted",
      yours: "YOURS",
      uploaded_owner: "This browser remembers it is yours: you can delete it from here whenever you want.",
      err_bad_key: "It could not be deleted: this pack was not uploaded from this browser.",
      votes: "%s votes",
      one_vote: "1 vote",
      no_votes: "No votes yet",
      rate_label: "Rate it:",
      your_vote: "Your vote:",
      rated: "Thanks for rating it!",
      sort_label: "Sort",
      sort_newest: "Newest",
      sort_rating: "Top rated",
      sort_downloads: "Most downloaded",
      w_new_teams: ["1 new team", "%s new teams"],
      w_changed_teams: ["Changes 1 team", "Changes %s teams"],
      w_changed_nat: ["Changes 1 national team", "Changes %s national teams"],
      w_players: ["1 player", "%s players"],
      w_players_new: ["1 new player", "%s new players"],
      w_players_changed: ["1 changed player", "%s changed players"],
      w_leagues_new: ["1 new league", "%s new leagues"],
      w_leagues_changed: ["1 changed league", "%s changed leagues"],
      w_stadiums: ["1 stadium", "%s stadiums"],
      w_countries: ["1 country", "%s countries"],
      w_competitions: ["1 cup", "%s cups"],
      w_formations: ["1 formation", "%s formations"],
      see_details: "SEE DETAILS",
      details_loading: "Loading details...",
      details_failed: "The details could not be loaded. Try again in a while.",
      d_new_teams: "New teams",
      d_changed_teams: "Teams it changes",
      d_players: "Players it changes",
      d_leagues: "Leagues",
      d_stadiums: "Stadiums",
      d_countries: "Countries",
      d_competitions: "Cups",
      d_formations: "Formations",
      d_credits: "Credits and sources",
      d_rest_world: "Rest of the world",
      d_new: "NEW",
      d_no_team: "No team",
      d_other: "Others",
      d_show_more: "SHOW %s MORE",
      d_callups: "%s called up",
      d_starters: "In yellow, the starting eleven · (C) captain",
      d_license: "License",
      d_sources: "Sources",
      d_fields: "Changes",
      col_number: "No.",
      col_name: "Name",
      col_pos: "Pos.",
      col_age: "Age",
      col_ovr: "Rating",
      positions: { POR: "GK", DEF: "DF", MED: "MF", DEL: "FW" },
      formats: { FUTBOL_11: "11-a-side", FUTBOL_7: "7-a-side", ARCADE_5: "5-a-side", STREET_5: "Street 5", STREET_5_MINI: "Street 5" },
      player_field_names: { name: "name", number: "number", position: "position", team: "team", nationality: "nationality", age: "age", foot: "foot", height: "height", sex: "sex", appearance: "appearance", attributes: "attributes", traits: "traits" },
      key_title: "Your key to delete it",
      key_hint: "Keep it: with it you can delete the pack from another browser or phone (SEE DETAILS → DELETE WITH MY KEY).",
      copy_key: "COPY KEY",
      key_copied: "Key copied",
      delete_with_key: "Did you upload it? DELETE WITH MY KEY",
      key_prompt: "Paste the key you got when you uploaded it:",
      keys_imported: "Keys saved: from this browser you can delete %s packs."
    }
  };

  var TABS = [
    { id: "all", key: "tab_all" },
    { id: "oficial", key: "tab_oficial" },
    { id: "temporadas", key: "cat_temporadas" },
    { id: "equipos", key: "cat_equipos" },
    { id: "comunidad", key: "cat_comunidad" },
    { id: "escudos", key: "tab_escudos", soon: true },
    { id: "audio", key: "tab_audio", soon: true }
  ];

  var lang = localStorage.getItem("byteball_lang") || ((navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  var packs = [];
  var loaded = false;
  var failed = false;
  var tab = "all";
  var reporting = null;
  var suggesting = null;
  var serverVersion = 0;   // 3 o más: la aplicación web da VER DETALLES
  var base = null;         // los nombres de fábrica del juego (data/base.json)
  var basePlayers = null;  // y los de sus jugadores (data/base_players.json, solo si hacen falta)
  var detailPack = null;

  function $(id) { return document.getElementById(id); }

  // Las llaves de los paquetes subidos desde este navegador (para poder eliminarlos).
  function ownKeys() {
    try { return JSON.parse(localStorage.getItem("byteball_keys") || "{}") || {}; } catch (err) { return {}; }
  }

  // Lo que ya valoró este navegador: id → estrellas.
  function ownVotes() {
    try { return JSON.parse(localStorage.getItem("byteball_votes") || "{}") || {}; } catch (err) { return {}; }
  }

  function saveVote(id, stars) {
    var votes = ownVotes();
    votes[id] = stars;
    localStorage.setItem("byteball_votes", JSON.stringify(votes));
  }

  function starText(value) {
    var full = Math.round(value);
    return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
  }

  function saveKey(id, key) {
    var keys = ownKeys();
    if (key) keys[id] = key; else delete keys[id];
    localStorage.setItem("byteball_keys", JSON.stringify(keys));
  }

  function t(key) {
    return (TEXT[lang] && TEXT[lang][key]) || TEXT.es[key] || key;
  }

  function fmt(key, value) { return t(key).replace("%s", value); }

  function number(value) { return Number(value || 0).toLocaleString(lang === "es" ? "es" : "en"); }

  // ["1 cosa", "%s cosas"]: el texto para n.
  function count(key, n) {
    var forms = t(key);
    if (!Array.isArray(forms)) return String(n);
    return Number(n) === 1 ? forms[0] : forms[1].replace("%s", number(n));
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    $("lang").textContent = lang === "es" ? "EN" : "ES";
    document.querySelectorAll("[data-i18n]").forEach(function (node) { node.textContent = t(node.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) { node.placeholder = t(node.getAttribute("data-i18n-placeholder")); });
    $("terms-link").href = "condiciones.html?lang=" + lang;
    renderTabs();
    render();
  }

  function renderTabs() {
    var nav = $("tabs");
    nav.innerHTML = "";
    TABS.forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-selected", String(item.id === tab));
      button.textContent = t(item.key).toUpperCase();
      if (item.soon) {
        var soon = document.createElement("span");
        soon.className = "soon";
        soon.textContent = t("soon");
        button.appendChild(soon);
      }
      button.addEventListener("click", function () { tab = item.id; renderTabs(); render(); });
      nav.appendChild(button);
    });
  }

  function packLink(id) { return SCRIPT + "?pack=" + encodeURIComponent(id); }

  function sizeText(bytes) {
    return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " KB" : (bytes / 1024 / 1024).toFixed(1) + " MB";
  }

  function dateText(value) {
    var date = new Date(value);
    return isNaN(date.getTime()) ? "" : date.toLocaleDateString(lang === "es" ? "es" : "en", { year: "numeric", month: "short", day: "numeric" });
  }

  function visiblePacks() {
    var query = $("search").value.trim().toLowerCase();
    return packs.filter(function (pack) {
      if (tab === "oficial" && !pack.official) return false;
      if (tab !== "all" && tab !== "oficial" && pack.category !== tab) return false;
      if (!query) return true;
      return [pack.name, pack.author, pack.description].join(" ").toLowerCase().indexOf(query) >= 0;
    }).sort(function (a, b) {
      if (a.official !== b.official) return a.official ? -1 : 1;
      var order = $("sort").value;
      if (order === "rating" && (b.rating || 0) !== (a.rating || 0)) return (b.rating || 0) - (a.rating || 0);
      if (order === "rating" && (b.votes || 0) !== (a.votes || 0)) return (b.votes || 0) - (a.votes || 0);
      if (order === "downloads" && (b.downloads || 0) !== (a.downloads || 0)) return (b.downloads || 0) - (a.downloads || 0);
      return String(b.date).localeCompare(String(a.date));
    });
  }

  function render() {
    var grid = $("grid");
    var status = $("status");
    grid.innerHTML = "";
    var current = TABS.filter(function (item) { return item.id === tab; })[0];
    if (current && current.soon) {
      status.textContent = "";
      var panel = document.createElement("div");
      panel.className = "soon-panel";
      var strong = document.createElement("strong");
      strong.textContent = t("soon");
      panel.appendChild(strong);
      panel.appendChild(document.createTextNode(t("soon_" + tab)));
      grid.appendChild(panel);
      return;
    }
    if (!SCRIPT) { status.textContent = t("not_ready"); return; }
    if (failed) { status.textContent = t("load_failed"); return; }
    if (!loaded) { status.textContent = t("loading"); return; }
    var list = visiblePacks();
    status.textContent = list.length ? "" : ($("search").value.trim() ? t("no_results") : t("empty"));
    list.forEach(function (pack) { grid.appendChild(card(pack)); });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function card(pack) {
    var box = el("article", "card" + (pack.official ? " official" : ""));
    var tags = el("div", "tags");
    tags.appendChild(el("span", "tag" + (pack.official ? " official" : ""), pack.official ? t("official") : t("cat_" + pack.category).toUpperCase()));
    if (pack.source) tags.appendChild(el("span", "tag source" + (pack.source === "juego" ? " game" : ""), pack.source === "juego" ? t("from_game") : t("from_page")));
    var mine = ownKeys()[pack.id];
    if (mine) tags.appendChild(el("span", "tag mine", t("yours")));
    box.appendChild(tags);
    box.appendChild(el("h3", "", pack.name));
    box.appendChild(el("div", "meta", t("by") + " " + pack.author + " · " + dateText(pack.date) + " · " + sizeText(pack.bytes) + " · " + pack.downloads + " " + t("downloads")));
    if (pack.description) box.appendChild(el("p", "desc", pack.description));
    var what = summaryBlock(pack);
    if (what) box.appendChild(what);
    box.appendChild(ratingRow(pack));
    var buttons = el("div", "buttons");
    var copy = el("button", "btn small primary", t("copy_link"));
    copy.type = "button";
    copy.addEventListener("click", function () { copyText(packLink(pack.id)); });
    var download = el("button", "btn small", t("download"));
    download.type = "button";
    download.addEventListener("click", function () { downloadPack(pack, download); });
    var report = el("button", "btn small link", t("report"));
    report.type = "button";
    report.addEventListener("click", function () { openReport(pack); });
    var other = el("button", "btn small link", t("other_section"));
    other.type = "button";
    other.addEventListener("click", function () { openSuggest(pack); });
    buttons.appendChild(copy);
    buttons.appendChild(download);
    buttons.appendChild(other);
    buttons.appendChild(report);
    if (mine) {
      var remove = el("button", "btn small danger", t("delete_button"));
      remove.type = "button";
      remove.addEventListener("click", function () { deletePack(pack, remove); });
      buttons.appendChild(remove);
    }
    box.appendChild(buttons);
    return box;
  }

  // "Qué trae": lo que el juego (o los datos) dicen del paquete; listas largas, recortadas.
  function listText(items, max) {
    var shown = items.slice(0, max);
    var text = shown.join(", ");
    if (items.length > max) text += " " + fmt("sum_more", items.length - max);
    return text;
  }

  function fieldText(fields) {
    var names = TEXT[lang].field_names || {};
    return (fields || []).map(function (field) { return names[field] || field; }).join(", ");
  }

  // --- Qué trae (tarjeta) ---

  function baseTeam(id) { return (base && base.teams && base.teams[id]) || null; }
  function baseTeamName(id) { var team = baseTeam(id); return team ? team[0] : ""; }
  function baseLeagueName(id) { var league = base && base.leagues && base.leagues[id]; return league ? league[0] : ""; }
  function baseCountryName(id) { return (base && base.countries && base.countries[id]) || ""; }

  // "Antes → ahora" (o solo uno si no cambia o no se sabe).
  function renamed(before, after) {
    if (before && after && before !== after) return before + " → " + after;
    return after || before || "";
  }

  function teamLabel(item) {
    return renamed(baseTeamName(item.id), item.name) || item.id;
  }

  function leagueLabel(item) {
    return renamed(baseLeagueName(item.id), item.name) || item.id;
  }

  function namesText(names, total) {
    var text = names.join(", ");
    if (total > names.length) text += " " + fmt("sum_more", number(total - names.length));
    return text;
  }

  function line(list, strong, rest) {
    var item = el("li", "");
    item.appendChild(el("b", "", strong));
    if (rest) item.appendChild(document.createTextNode(rest));
    list.appendChild(item);
  }

  function summaryBlock(pack) {
    var summary = pack.summary || {};
    if (!(Number(summary.v) >= 3)) return oldSummaryBlock(summary);
    var list = el("ul", "");
    if (summary.teams_new) {
      var names = (summary.new_list || []).map(function (team) { return team.name; });
      line(list, count("w_new_teams", summary.teams_new), ": " + namesText(names, summary.teams_new) +
        (summary.new_players_in_teams ? " · " + count("w_players", summary.new_players_in_teams) : ""));
    }
    if (summary.teams_changed) {
      var changed = (summary.changed_list || []).slice(0, 3).map(teamLabel);
      var fields = fieldText(summary.changed_fields || []);
      line(list, count(summary.national ? "w_changed_nat" : "w_changed_teams", summary.teams_changed),
        ": " + namesText(changed, summary.teams_changed) + (fields ? " (" + fields + ")" : ""));
    }
    if (summary.players_new) line(list, count("w_players_new", summary.players_new), "");
    if (summary.players_changed) {
      var playerFields = playerFieldText(summary.player_fields || []);
      line(list, count("w_players_changed", summary.players_changed), playerFields ? " (" + playerFields + ")" : "");
    }
    if (summary.leagues_new || summary.leagues_changed) {
      var leagues = (summary.league_list || []).slice(0, 3).map(leagueLabel);
      var total = (summary.leagues_new || 0) + (summary.leagues_changed || 0);
      var title = summary.leagues_new && !summary.leagues_changed ? count("w_leagues_new", summary.leagues_new) :
        !summary.leagues_new ? count("w_leagues_changed", summary.leagues_changed) : count("w_leagues_changed", total);
      line(list, title, ": " + namesText(leagues, total));
    }
    var others = [];
    ["stadiums", "competitions", "countries"].forEach(function (kind) {
      if (summary[kind]) others.push(count("w_" + kind, summary[kind]));
    });
    if (others.length) line(list, others.join(" · "), "");
    if (summary.formations) line(list, count("w_formations", summary.formations), ": " + namesText(summary.formation_list || [], summary.formations));
    if (!list.children.length) return null;
    var block = el("div", "what");
    block.appendChild(el("strong", "", t("what_title")));
    block.appendChild(list);
    if (summary.more && serverVersion >= 3) {
      var more = el("button", "btn small more", t("see_details"));
      more.type = "button";
      more.addEventListener("click", function () { openDetail(pack); });
      block.appendChild(more);
    }
    return block;
  }

  function playerFieldText(fields) {
    var names = TEXT[lang].player_field_names || {};
    return (fields || []).map(function (field) { return names[field] || field; }).join(", ");
  }

  // El "Qué trae" de los paquetes subidos antes (hasta que la aplicación web los rehace).
  function oldSummaryBlock(summary) {
    var lines = [];
    if (summary.new_teams && summary.new_teams.length) {
      lines.push(t("sum_new_teams") + ": " + listText(summary.new_teams.map(function (team) {
        return team.name + (team.players ? " (" + fmt("sum_squad", team.players) + ")" : "");
      }), 4));
    }
    if (summary.changed_teams && summary.changed_teams.length) {
      var changed = summary.changed_teams.map(function (team) {
        return team.name + (team.fields && team.fields.length ? " (" + fieldText(team.fields) + ")" : "");
      });
      var extra = Math.max(changed.length - 3, 0) + (Number(summary.more_teams) || 0);
      var text = changed.slice(0, 3).join(", ");
      if (extra) text += " " + fmt("sum_more", extra);
      lines.push(t("sum_changed_teams") + ": " + text);
    }
    if (summary.players) lines.push(fmt("sum_players", summary.players));
    if (summary.leagues && summary.leagues.length) lines.push(t("sum_leagues") + ": " + listText(summary.leagues, 3));
    ["stadiums", "countries", "competitions"].forEach(function (kind) {
      if (summary[kind]) lines.push(fmt("sum_" + kind, summary[kind]));
    });
    if (summary.formations && summary.formations.length) lines.push(t("sum_formations") + ": " + listText(summary.formations, 4));
    if (!lines.length) return null;
    var block = el("div", "what");
    block.appendChild(el("strong", "", t("what_title")));
    var list = el("ul", "");
    lines.forEach(function (line) { list.appendChild(el("li", "", line)); });
    block.appendChild(list);
    return block;
  }

  function toast(text) {
    var node = el("div", "toast", text);
    node.setAttribute("role", "status");
    document.body.appendChild(node);
    setTimeout(function () { node.remove(); }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(t("copied")); }, function () { window.prompt(t("copy_manual"), text); });
    } else {
      window.prompt(t("copy_manual"), text);
    }
  }

  function downloadPack(pack, button) {
    button.disabled = true;
    fetch(packLink(pack.id)).then(function (response) { return response.json(); }).then(function (data) {
      button.disabled = false;
      if (!data.ok || !data.mirrors || !data.mirrors.length) { toast(t("download_failed")); return; }
      window.location.href = data.mirrors[0];
    }).catch(function () {
      button.disabled = false;
      toast(t("download_failed"));
    });
  }

  function load() {
    if (!SCRIPT) {
      $("notice").hidden = false;
      $("notice").textContent = t("not_ready");
      render();
      return;
    }
    fetch(SCRIPT + "?action=list").then(function (response) { return response.json(); }).then(function (data) {
      packs = (data && data.packs) || [];
      serverVersion = Number(data && data.version) || 0;
      loaded = true;
      render();
    }).catch(function () {
      failed = true;
      render();
    });
  }

  function post(payload) {
    // text/plain: sin petición previa de CORS (Apps Script no la contesta).
    return fetch(SCRIPT, { method: "POST", body: JSON.stringify(payload) }).then(function (response) { return response.json(); });
  }

  function errorText(code) {
    return TEXT[lang]["err_" + code] ? t("err_" + code) : t("err_generic");
  }

  function setMessage(id, text, kind) {
    var node = $(id);
    node.textContent = text;
    node.className = "message" + (kind ? " " + kind : "");
  }

  // --- Subir ---

  function openUpload() {
    $("upload-form").reset();
    $("upload-result").hidden = true;
    $("upload-key-box").hidden = true;
    $("send-upload").disabled = !SCRIPT;
    setMessage("upload-message", SCRIPT ? "" : t("not_ready"), SCRIPT ? "" : "error");
    $("upload-dialog").showModal();
  }

  function toBase64(buffer) {
    var bytes = new Uint8Array(buffer);
    var chunks = [];
    for (var i = 0; i < bytes.length; i += 0x8000) {
      chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)));
    }
    return btoa(chunks.join(""));
  }

  function sendUpload(event) {
    event.preventDefault();
    var file = $("f-file").files[0];
    if (!file || !/\.bytepack$/i.test(file.name)) { setMessage("upload-message", t("err_bad_extension"), "error"); return; }
    if (file.size > MAX_BYTES) { setMessage("upload-message", t("err_too_big"), "error"); return; }
    if (!$("f-name").value.trim() || !$("f-author").value.trim()) { setMessage("upload-message", t("err_missing_fields"), "error"); return; }
    if (!$("f-accept").checked) { setMessage("upload-message", t("err_terms"), "error"); return; }
    $("send-upload").disabled = true;
    setMessage("upload-message", t("uploading"), "");
    file.arrayBuffer().then(function (buffer) {
      return post({
        action: "upload",
        name: $("f-name").value,
        author: $("f-author").value,
        description: $("f-description").value,
        category: $("f-category").value,
        accept: true,
        website: $("f-website").value,
        file: toBase64(buffer)
      });
    }).then(function (data) {
      $("send-upload").disabled = false;
      if (!data.ok) { setMessage("upload-message", errorText(data.error), "error"); return; }
      if (data.key) saveKey(data.id, data.key);
      setMessage("upload-message", t("uploaded") + " " + t("uploaded_owner"), "ok");
      $("upload-link").textContent = data.link;
      $("upload-result").hidden = false;
      $("upload-key").textContent = data.key || "";
      $("upload-key-box").hidden = !data.key;
      $("send-upload").disabled = true;
      loaded = false;
      load();
    }).catch(function () {
      $("send-upload").disabled = false;
      setMessage("upload-message", t("err_generic"), "error");
    });
  }

  // --- Denunciar ---

  function openReport(pack) {
    reporting = pack;
    $("report-form").reset();
    $("report-pack").textContent = pack.name + " · " + pack.author;
    $("send-report").disabled = false;
    setMessage("report-message", "", "");
    $("report-dialog").showModal();
  }

  function sendReport(event) {
    event.preventDefault();
    if (!reporting) return;
    $("send-report").disabled = true;
    setMessage("report-message", t("reporting"), "");
    var reason = $("r-reason").value + ($("r-details").value.trim() ? ": " + $("r-details").value.trim() : "");
    post({ action: "report", id: reporting.id, reason: reason }).then(function (data) {
      if (!data.ok) {
        $("send-report").disabled = false;
        setMessage("report-message", errorText(data.error), "error");
        return;
      }
      setMessage("report-message", t("reported"), "ok");
    }).catch(function () {
      $("send-report").disabled = false;
      setMessage("report-message", t("err_generic"), "error");
    });
  }

  // --- Valorar ---

  function ratingRow(pack) {
    var row = el("div", "rating");
    var votes = Number(pack.votes) || 0;
    var average = el("span", "average");
    average.appendChild(el("span", "stars", starText(pack.rating || 0)));
    average.appendChild(document.createTextNode(votes ? " " + (pack.rating || 0).toFixed(1) + " · " + (votes === 1 ? t("one_vote") : fmt("votes", votes)) : " " + t("no_votes")));
    row.appendChild(average);
    var mine = ownVotes()[pack.id];
    var picker = el("span", "picker");
    if (mine) {
      picker.appendChild(document.createTextNode(t("your_vote") + " "));
      picker.appendChild(el("span", "stars mine", starText(mine)));
    } else {
      picker.appendChild(document.createTextNode(t("rate_label") + " "));
      for (var star = 1; star <= 5; star++) {
        var button = el("button", "star", "☆");
        button.type = "button";
        button.setAttribute("aria-label", star + " / 5");
        button.dataset.star = String(star);
        button.addEventListener("mouseenter", function (event) { lightStars(picker, Number(event.target.dataset.star)); });
        button.addEventListener("focus", function (event) { lightStars(picker, Number(event.target.dataset.star)); });
        button.addEventListener("click", function (event) { ratePack(pack, Number(event.target.dataset.star), picker); });
        picker.appendChild(button);
      }
      picker.addEventListener("mouseleave", function () { lightStars(picker, 0); });
    }
    row.appendChild(picker);
    return row;
  }

  function lightStars(picker, upTo) {
    picker.querySelectorAll(".star").forEach(function (button) {
      button.textContent = Number(button.dataset.star) <= upTo ? "★" : "☆";
    });
  }

  function ratePack(pack, stars, picker) {
    picker.querySelectorAll(".star").forEach(function (button) { button.disabled = true; });
    post({ action: "rate", id: pack.id, stars: stars }).then(function (data) {
      if (!data.ok) {
        picker.querySelectorAll(".star").forEach(function (button) { button.disabled = false; });
        toast(errorText(data.error));
        return;
      }
      saveVote(pack.id, stars);
      pack.votes = data.votes;
      pack.rating = data.rating;
      toast(t("rated"));
      render();
    }).catch(function () {
      picker.querySelectorAll(".star").forEach(function (button) { button.disabled = false; });
      toast(t("err_generic"));
    });
  }

  // --- Eliminar uno propio ---

  function deletePack(pack, button) {
    if (!window.confirm(t("delete_confirm") + "\n\n" + pack.name)) return;
    button.disabled = true;
    post({ action: "delete", id: pack.id, key: ownKeys()[pack.id] || "" }).then(function (data) {
      if (!data.ok) {
        button.disabled = false;
        toast(errorText(data.error));
        return;
      }
      saveKey(pack.id, null);
      toast(t("deleted"));
      packs = packs.filter(function (item) { return item.id !== pack.id; });
      render();
    }).catch(function () {
      button.disabled = false;
      toast(t("err_generic"));
    });
  }

  // --- Otra sección (no es una denuncia) ---

  function openSuggest(pack) {
    suggesting = pack;
    var select = $("s-category");
    select.innerHTML = "";
    ["temporadas", "equipos", "comunidad"].forEach(function (category) {
      if (category === pack.category) return;
      var option = document.createElement("option");
      option.value = category;
      option.textContent = t("cat_" + category);
      select.appendChild(option);
    });
    $("suggest-pack").textContent = pack.name + " · " + t("cat_" + pack.category);
    $("send-suggest").disabled = false;
    setMessage("suggest-message", "", "");
    $("suggest-dialog").showModal();
  }

  function sendSuggest(event) {
    event.preventDefault();
    if (!suggesting) return;
    $("send-suggest").disabled = true;
    post({ action: "suggest", id: suggesting.id, category: $("s-category").value }).then(function (data) {
      if (!data.ok) {
        $("send-suggest").disabled = false;
        setMessage("suggest-message", errorText(data.error), "error");
        return;
      }
      setMessage("suggest-message", data.moved ? t("suggest_moved") : t("suggested"), "ok");
      if (data.moved) { loaded = false; load(); }
    }).catch(function () {
      $("send-suggest").disabled = false;
      setMessage("suggest-message", t("err_generic"), "error");
    });
  }

  // --- VER DETALLES ---
  // Lo que trae un paquete en detalle (?action=detail): cada parte se pinta al abrirla (un paquete
  // con miles de jugadores no se dibuja de golpe); los de fábrica van con su nombre de fábrica.

  var POSITION_ORDER = { POR: 0, DEF: 1, MED: 2, DEL: 3 };
  var CHUNK = 100;

  function loadBase() {
    return fetch("data/base.json").then(function (response) { return response.json(); }).then(function (data) {
      base = data;
      render();
    }).catch(function () { base = { teams: {}, leagues: {}, countries: {}, stadiums: {} }; });
  }

  function loadBasePlayers() {
    if (basePlayers) return Promise.resolve(basePlayers);
    return fetch("data/base_players.json").then(function (response) { return response.json(); }).then(function (data) {
      basePlayers = data;
      return data;
    }).catch(function () { basePlayers = {}; return basePlayers; });
  }

  function openDetail(pack) {
    detailPack = pack;
    $("detail-title").textContent = pack.name;
    $("detail-meta").textContent = t("by") + " " + pack.author;
    var body = $("detail-body");
    body.innerHTML = "";
    body.appendChild(el("p", "status", t("details_loading")));
    $("detail-dialog").showModal();
    fetch(SCRIPT + "?action=detail&id=" + encodeURIComponent(pack.id)).then(function (response) { return response.json(); }).then(function (data) {
      if (!data.ok || !data.detail) throw new Error("no");
      var detail = data.detail;
      var needsPlayers = (detail.players || []).length > 0 || (detail.teams || []).some(function (team) {
        return !team.isNew && team.players.some(function (row) { return row[0].indexOf("USR_") !== 0; });
      });
      return (needsPlayers ? loadBasePlayers() : Promise.resolve(null)).then(function () { return detail; });
    }).then(function (detail) {
      if (detailPack !== pack) return;
      renderDetail(detail);
    }).catch(function () {
      if (detailPack !== pack) return;
      body.innerHTML = "";
      body.appendChild(el("p", "message error", t("details_failed")));
    });
  }

  // Una parte plegable: build() la llena la primera vez que se abre.
  function section(parent, title, total, open, build) {
    var box = el("details", "dsec");
    var head = el("summary", "");
    head.appendChild(el("span", "", title));
    head.appendChild(el("span", "count", number(total)));
    box.appendChild(head);
    var inner = el("div", "dbody");
    box.appendChild(inner);
    var built = false;
    function fill() { if (!built) { built = true; build(inner); } }
    box.addEventListener("toggle", function () { if (box.open) fill(); });
    if (open) { box.open = true; fill(); }
    parent.appendChild(box);
    return box;
  }

  // Una lista larga, de CHUNK en CHUNK (MOSTRAR N MÁS).
  function chunked(parent, items, draw) {
    var shown = 0;
    var more = null;
    function next() {
      var end = Math.min(shown + CHUNK, items.length);
      for (; shown < end; shown++) parent.insertBefore(draw(items[shown]), more);
      if (shown >= items.length && more) { more.remove(); more = null; }
      else if (more) more.textContent = fmt("d_show_more", number(Math.min(CHUNK, items.length - shown)));
    }
    if (items.length > CHUNK) {
      more = el("button", "btn small", "");
      more.type = "button";
      more.addEventListener("click", next);
      parent.appendChild(more);
    }
    next();
  }

  function chips(parent, fields, names) {
    if (!fields || !fields.length) return;
    var row = el("div", "chips");
    row.appendChild(el("span", "chip-label", t("d_fields") + ":"));
    fields.forEach(function (field) { row.appendChild(el("span", "chip", names[field] || field)); });
    parent.appendChild(row);
  }

  function swatch(colors) {
    var box = el("span", "swatch");
    (colors || []).slice(0, 2).forEach(function (color) {
      var part = el("span", "");
      if (/^#[0-9a-fA-F]{6}$/.test(color)) part.style.background = color;
      box.appendChild(part);
    });
    return box;
  }

  function oldPlayerName(id) {
    var row = basePlayers && basePlayers[id];
    return row ? row[0] : "";
  }

  function renderDetail(detail) {
    var body = $("detail-body");
    body.innerHTML = "";
    var leaguesInPack = {};
    (detail.leagues || []).forEach(function (league) { leaguesInPack[league.id] = league.name || ""; });
    var created = (detail.teams || []).filter(function (team) { return team.isNew; });
    var changed = (detail.teams || []).filter(function (team) { return !team.isNew; });
    var small = (detail.teams || []).length <= 3;
    if (created.length) {
      section(body, t("d_new_teams"), created.length, true, function (inner) { teamList(inner, created, leaguesInPack, small); });
    }
    if (changed.length) {
      section(body, t("d_changed_teams"), changed.length, !created.length, function (inner) { teamList(inner, changed, leaguesInPack, small); });
    }
    if ((detail.players || []).length) {
      section(body, t("d_players"), detail.players.length, !(detail.teams || []).length, function (inner) { playerGroups(inner, detail.players, detail.teams || []); });
    }
    if ((detail.leagues || []).length) {
      section(body, t("d_leagues"), detail.leagues.length, false, function (inner) {
        var list = el("ul", "plain");
        inner.appendChild(list);
        chunked(list, detail.leagues, function (league) {
          var item = el("li", "", leagueLabel(league));
          if (league.isNew) {
            item.appendChild(el("span", "chip new", t("d_new")));
            if (league.teams) item.appendChild(document.createTextNode(" · " + count("w_new_teams", league.teams).replace(/^\S+\s/, league.teams + " ")));
          }
          return item;
        });
      });
    }
    if ((detail.stadiums || []).length) {
      section(body, t("d_stadiums"), detail.stadiums.length, false, function (inner) {
        var list = el("ul", "plain");
        inner.appendChild(list);
        chunked(list, detail.stadiums, function (stadium) {
          var old = base && base.stadiums && base.stadiums[stadium.id];
          var text = renamed(old ? old[0] : "", stadium.name) || stadium.id;
          var city = stadium.city || (old ? old[1] : "");
          return el("li", "", text + (city ? " · " + city : "") + (stadium.capacity ? " · " + number(stadium.capacity) : ""));
        });
      });
    }
    if ((detail.competitions || []).length) {
      section(body, t("d_competitions"), detail.competitions.length, false, function (inner) {
        var list = el("ul", "plain");
        inner.appendChild(list);
        chunked(list, detail.competitions, function (cup) { return el("li", "", cup.name || cup.id); });
      });
    }
    if ((detail.countries || []).length) {
      section(body, t("d_countries"), detail.countries.length, false, function (inner) {
        var list = el("ul", "plain");
        inner.appendChild(list);
        chunked(list, detail.countries, function (country) { return el("li", "", renamed(baseCountryName(country.id), country.name) || country.id); });
      });
    }
    if ((detail.formations || []).length) {
      section(body, t("d_formations"), detail.formations.length, !(detail.teams || []).length && !(detail.players || []).length, function (inner) {
        var grid = el("div", "formations");
        inner.appendChild(grid);
        detail.formations.forEach(function (formation) { grid.appendChild(formationCard(formation)); });
      });
    }
    var info = detail.info || {};
    if (info.license || (info.credits || []).length || (info.sources || []).length) {
      section(body, t("d_credits"), (info.credits || []).length + (info.sources || []).length, false, function (inner) {
        if (info.license) inner.appendChild(el("p", "", t("d_license") + ": " + info.license));
        if ((info.credits || []).length) {
          var list = el("ul", "plain");
          info.credits.forEach(function (credit) { list.appendChild(el("li", "", credit)); });
          inner.appendChild(list);
        }
        if ((info.sources || []).length) {
          inner.appendChild(el("p", "dim", t("d_sources") + ":"));
          var sources = el("ul", "plain sources");
          info.sources.forEach(function (url) {
            if (!/^https?:\/\//.test(url)) return;
            var item = el("li", "");
            var link = el("a", "", url);
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            item.appendChild(link);
            sources.appendChild(item);
          });
          inner.appendChild(sources);
        }
      });
    }
  }

  // Equipos (nuevos o cambiados): cada uno se abre con su plantilla. Con muchos, por liga.
  function teamList(parent, teams, leaguesInPack, openAll) {
    if (teams.length <= 40) {
      teams.forEach(function (team) { parent.appendChild(teamItem(team, leaguesInPack, openAll)); });
      return;
    }
    var groups = {};
    var order = [];
    teams.forEach(function (team) {
      var known = baseTeam(team.id);
      var league = team.league || (known ? known[3] : "");
      var label = team.rest ? t("d_rest_world") : (leaguesInPack[league] || baseLeagueName(league) || (known && !known[3] ? baseCountryName(known[2]) : "") || t("d_other"));
      if (!groups[label]) { groups[label] = []; order.push(label); }
      groups[label].push(team);
    });
    sortLabels(order).forEach(function (label) {
      var box = el("details", "group");
      var head = el("summary", "");
      head.appendChild(el("span", "", label));
      head.appendChild(el("span", "count", number(groups[label].length)));
      box.appendChild(head);
      var built = false;
      box.addEventListener("toggle", function () {
        if (!box.open || built) return;
        built = true;
        groups[label].forEach(function (team) { box.appendChild(teamItem(team, leaguesInPack, false)); });
      });
      parent.appendChild(box);
    });
  }

  function teamItem(team, leaguesInPack, open) {
    var box = el("details", "team");
    var head = el("summary", "");
    if (team.colors && team.colors.length) head.appendChild(swatch(team.colors));
    head.appendChild(el("span", "tname", team.isNew ? (team.name || team.id) : teamLabel(team)));
    var known = baseTeam(team.id);
    var meta = [];
    var country = team.country || (known ? known[2] : "");
    if (country) meta.push(baseCountryName(country) || country);
    if (team.rest) meta.push(t("d_rest_world"));
    else if (team.league) meta.push(leaguesInPack[team.league] || baseLeagueName(team.league) || team.league);
    if (team.players.length) meta.push(count("w_players", team.players.length));
    if (team.callups) meta.push(fmt("d_callups", team.callups));
    if (meta.length) head.appendChild(el("span", "tmeta", meta.join(" · ")));
    box.appendChild(head);
    var built = false;
    function fill() {
      if (built) return;
      built = true;
      if (!team.isNew) chips(box, team.fields.filter(function (field) { return field !== "players"; }), TEXT[lang].field_names || {});
      if (team.players.length) box.appendChild(squadTable(team));
    }
    box.addEventListener("toggle", function () { if (box.open) fill(); });
    if (open) { box.open = true; fill(); }
    return box;
  }

  function squadTable(team) {
    var wrap = el("div", "table-wrap");
    var table = el("table", "squad");
    var head = el("tr", "");
    ["col_number", "col_name", "col_pos", "col_age", "col_ovr"].forEach(function (key) { head.appendChild(el("th", "", t(key))); });
    var thead = el("thead", "");
    thead.appendChild(head);
    table.appendChild(thead);
    var starters = {};
    (team.xi || []).forEach(function (id) { starters[id] = true; });
    var rows = team.players.slice().sort(function (a, b) {
      return (starters[b[0]] ? 1 : 0) - (starters[a[0]] ? 1 : 0) || (POSITION_ORDER[a[2]] || 0) - (POSITION_ORDER[b[2]] || 0) || (a[3] || 99) - (b[3] || 99);
    });
    var tbody = el("tbody", "");
    rows.forEach(function (row) {
      var tr = el("tr", starters[row[0]] ? "xi" : "");
      var name = row[1] || oldPlayerName(row[0]) || row[0];
      if (row[1] && row[0].indexOf("USR_") !== 0) name = renamed(oldPlayerName(row[0]), row[1]);
      if (team.captain === row[0]) name += " (C)";
      tr.appendChild(el("td", "num", row[3] ? String(row[3]) : ""));
      tr.appendChild(el("td", "", name));
      tr.appendChild(el("td", "", row[2] ? (t("positions")[row[2]] || row[2]) : ""));
      tr.appendChild(el("td", "num", row[4] ? String(row[4]) : ""));
      tr.appendChild(el("td", "num ovr", row[5] ? String(row[5]) : ""));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (team.xi && team.xi.length) wrap.appendChild(el("p", "dim small", t("d_starters")));
    return wrap;
  }

  // Jugadores sueltos (de equipos que el paquete no trae): por su equipo y, con muchos, por liga.
  function playerGroups(parent, rows, teams) {
    var teamNames = {};
    teams.forEach(function (team) { teamNames[team.id] = team.name || ""; });
    var byTeam = {};
    var order = [];
    rows.forEach(function (row) {
      var team = row[6] || (basePlayers && basePlayers[row[0]] ? basePlayers[row[0]][1] : "");
      if (!byTeam[team]) { byTeam[team] = []; order.push(team); }
      byTeam[team].push(row);
    });
    function teamGroup(team) {
      var box = el("details", "team");
      var head = el("summary", "");
      head.appendChild(el("span", "tname", team ? (renamed(baseTeamName(team), teamNames[team]) || team) : t("d_no_team")));
      head.appendChild(el("span", "count", number(byTeam[team].length)));
      box.appendChild(head);
      var built = false;
      box.addEventListener("toggle", function () {
        if (!box.open || built) return;
        built = true;
        var list = el("ul", "plain");
        box.appendChild(list);
        chunked(list, byTeam[team], function (row) {
          var fields = String(row[7] || "").split(",").filter(function (field) { return field && field !== "name"; });
          var text = renamed(oldPlayerName(row[0]), row[1]) || row[0];
          if (fields.length) text += " · " + playerFieldText(fields);
          return el("li", "", text);
        });
      });
      return box;
    }
    if (order.length <= 40) {
      order.forEach(function (team) { parent.appendChild(teamGroup(team)); });
      return;
    }
    var leagues = {};
    var leagueOrder = [];
    order.forEach(function (team) {
      var known = baseTeam(team);
      var label = known ? (baseLeagueName(known[3]) || baseCountryName(known[2]) || t("d_other")) : t("d_other");
      if (!leagues[label]) { leagues[label] = []; leagueOrder.push(label); }
      leagues[label].push(team);
    });
    sortLabels(leagueOrder).forEach(function (label) {
      var box = el("details", "group");
      var head = el("summary", "");
      head.appendChild(el("span", "", label));
      var players = leagues[label].reduce(function (sum, team) { return sum + byTeam[team].length; }, 0);
      head.appendChild(el("span", "count", number(players)));
      box.appendChild(head);
      var built = false;
      box.addEventListener("toggle", function () {
        if (!box.open || built) return;
        built = true;
        leagues[label].forEach(function (team) { box.appendChild(teamGroup(team)); });
      });
      parent.appendChild(box);
    });
  }

  // Por orden alfabético, con Otros y Resto del mundo al final.
  function sortLabels(labels) {
    var last = [t("d_other"), t("d_rest_world")];
    return labels.slice().sort(function (a, b) {
      var la = last.indexOf(a) >= 0 ? 1 : 0;
      var lb = last.indexOf(b) >= 0 ? 1 : 0;
      return la - lb || a.localeCompare(b, lang);
    });
  }

  // Una formación: su nombre, para qué tamaño de cancha y dónde ataca cada uno (de lado, la portería
  // propia a la izquierda).
  function formationCard(formation) {
    var card = el("figure", "formation");
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 120 80");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", formation.name);
    function shape(tag, attrs) {
      var node = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
      svg.appendChild(node);
    }
    shape("rect", { x: 0, y: 0, width: 120, height: 80, fill: "#2f6b3c" });
    shape("rect", { x: 2, y: 2, width: 116, height: 76, fill: "none", stroke: "#cfe8d4", "stroke-width": 1 });
    shape("line", { x1: 60, y1: 2, x2: 60, y2: 78, stroke: "#cfe8d4", "stroke-width": 1 });
    shape("circle", { cx: 60, cy: 40, r: 9, fill: "none", stroke: "#cfe8d4", "stroke-width": 1 });
    shape("rect", { x: 2, y: 24, width: 12, height: 32, fill: "none", stroke: "#cfe8d4", "stroke-width": 1 });
    shape("rect", { x: 106, y: 24, width: 12, height: 32, fill: "none", stroke: "#cfe8d4", "stroke-width": 1 });
    var colors = { POR: "#f5d33f", DEF: "#5aa0ff", MED: "#7be08a", DEL: "#ff6b5e" };
    (formation.slots || []).forEach(function (slot) {
      shape("circle", { cx: (4 + slot[1] * 112).toFixed(1), cy: (4 + slot[2] * 72).toFixed(1), r: 3.4, fill: colors[slot[0]] || "#ffffff", stroke: "#10131f", "stroke-width": 0.8 });
    });
    card.appendChild(svg);
    var caption = el("figcaption", "");
    caption.appendChild(el("b", "", formation.name));
    if (formation.format) caption.appendChild(el("span", "dim", " · " + (t("formats")[formation.format] || formation.format)));
    card.appendChild(caption);
    return card;
  }

  // Quitar con la llave (desde otro navegador o teléfono).
  function deleteWithKey() {
    var pack = detailPack;
    if (!pack) return;
    var key = window.prompt(t("key_prompt"));
    if (!key || !key.trim()) return;
    if (!window.confirm(t("delete_confirm") + "\n\n" + pack.name)) return;
    post({ action: "delete", id: pack.id, key: key.trim() }).then(function (data) {
      if (!data.ok) { toast(errorText(data.error)); return; }
      saveKey(pack.id, null);
      $("detail-dialog").close();
      toast(t("deleted"));
      packs = packs.filter(function (item) { return item.id !== pack.id; });
      render();
    }).catch(function () { toast(t("err_generic")); });
  }

  // Un enlace con llaves (#llaves=...: base64 de {id: llave}) las guarda en este navegador.
  function importKeysFromLink() {
    var match = /^#llaves=([A-Za-z0-9_\-+/=]+)$/.exec(window.location.hash || "");
    if (!match) return;
    try {
      var text = atob(match[1].replace(/-/g, "+").replace(/_/g, "/"));
      var incoming = JSON.parse(decodeURIComponent(escape(text)));
      var total = 0;
      Object.keys(incoming || {}).forEach(function (id) {
        if (/^[A-Za-z0-9]{6,40}$/.test(id) && /^[A-Za-z0-9]{20,200}$/.test(String(incoming[id]))) {
          saveKey(id, String(incoming[id]));
          total++;
        }
      });
      if (total) setTimeout(function () { toast(fmt("keys_imported", total)); }, 400);
    } catch (err) { /* enlace roto: nada */ }
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  // --- Arranque ---

  $("lang").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("byteball_lang", lang);
    applyLanguage();
  });
  $("search").addEventListener("input", render);
  $("sort").addEventListener("change", render);
  $("open-upload").addEventListener("click", openUpload);
  $("close-upload").addEventListener("click", function () { $("upload-dialog").close(); });
  $("upload-form").addEventListener("submit", sendUpload);
  $("copy-upload-link").addEventListener("click", function () { copyText($("upload-link").textContent); });
  $("close-report").addEventListener("click", function () { $("report-dialog").close(); });
  $("report-form").addEventListener("submit", sendReport);
  $("close-suggest").addEventListener("click", function () { $("suggest-dialog").close(); });
  $("suggest-form").addEventListener("submit", sendSuggest);
  $("copy-upload-key").addEventListener("click", function () {
    var key = $("upload-key").textContent;
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(key).then(function () { toast(t("key_copied")); });
    else window.prompt(t("key_title"), key);
  });
  $("close-detail").addEventListener("click", function () { $("detail-dialog").close(); });
  $("detail-dialog").addEventListener("close", function () { detailPack = null; });
  $("delete-with-key").addEventListener("click", deleteWithKey);

  importKeysFromLink();
  applyLanguage();
  loadBase();
  load();
})();
