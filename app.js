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
      err_generic: "Algo falló. Inténtalo de nuevo en un rato."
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
      err_generic: "Something went wrong. Try again in a while."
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

  function $(id) { return document.getElementById(id); }

  function t(key) {
    return (TEXT[lang] && TEXT[lang][key]) || TEXT.es[key] || key;
  }

  function fmt(key, value) { return t(key).replace("%s", value); }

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
    box.appendChild(el("span", "tag" + (pack.official ? " official" : ""), pack.official ? t("official") : t("cat_" + pack.category).toUpperCase()));
    box.appendChild(el("h3", "", pack.name));
    box.appendChild(el("div", "meta", t("by") + " " + pack.author + " · " + dateText(pack.date) + " · " + sizeText(pack.bytes) + " · " + pack.downloads + " " + t("downloads")));
    if (pack.description) box.appendChild(el("p", "desc", pack.description));
    var contents = [];
    if (pack.contents && pack.contents.data) contents.push(fmt("contents_data", pack.contents.data));
    if (pack.contents && pack.contents.formations) contents.push(fmt("contents_formations", pack.contents.formations));
    if (contents.length) box.appendChild(el("div", "contents", contents.join(" · ")));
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
    buttons.appendChild(copy);
    buttons.appendChild(download);
    buttons.appendChild(report);
    box.appendChild(buttons);
    return box;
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
      setMessage("upload-message", t("uploaded"), "ok");
      $("upload-link").textContent = data.link;
      $("upload-result").hidden = false;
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

  // --- Arranque ---

  $("lang").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    localStorage.setItem("byteball_lang", lang);
    applyLanguage();
  });
  $("search").addEventListener("input", render);
  $("open-upload").addEventListener("click", openUpload);
  $("close-upload").addEventListener("click", function () { $("upload-dialog").close(); });
  $("upload-form").addEventListener("submit", sendUpload);
  $("copy-upload-link").addEventListener("click", function () { copyText($("upload-link").textContent); });
  $("close-report").addEventListener("click", function () { $("report-dialog").close(); });
  $("report-form").addEventListener("submit", sendReport);

  applyLanguage();
  load();
})();
