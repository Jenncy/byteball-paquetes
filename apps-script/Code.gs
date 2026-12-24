/**
 * ByteBall · Paquetes: el "servidor" de la página de paquetes, en Google Apps Script.
 *
 * Corre con la cuenta del dueño (la del Google Drive con espacio) y va pegado a una hoja de cálculo:
 * - la hoja "Paquetes" es la lista y el panel del dueño (estado, oficial, denuncias, descargas);
 * - cada paquete se guarda en COPIES copias en Drive: si Google bloquea una por demasiadas descargas,
 *   el juego baja la siguiente;
 * - por ahora solo se aceptan paquetes de DATOS y FORMACIONES (escudos y audio: próximamente).
 *
 * Lo que responde (la URL de la aplicación web, ".../exec"):
 *   GET  ?action=list        lista pública para la página (con "Qué trae" de cada uno)
 *   GET  ?action=detail&id=  lo que trae un paquete en detalle (VER DETALLES de la página)
 *   GET  ?action=catalog     catálogo para el juego (solo los oficiales)
 *   GET  ?pack=ID            la ficha que el juego baja al pegar el enlace (sus copias)
 *   POST {action:"upload"}   subir un paquete (desde la página o desde el juego: source "juego")
 *   POST {action:"report"}   denunciar un paquete
 *   POST {action:"suggest"}  sugerir otra sección (con SUGGESTIONS_TO_MOVE iguales, se mueve sola)
 *   POST {action:"delete"}   quitar un paquete propio (con la llave que recibió quien lo subió)
 *   POST {action:"rate"}     valorar un paquete (de 1 a 5 estrellas)
 */

var CONFIG = {
  COPIES: 3,                          // copias de cada paquete en Drive
  MAX_BYTES: 20 * 1024 * 1024,        // tamaño máximo de un paquete (20 MB)
  DAILY_UPLOADS: 100,                 // subidas al día, entre todos
  DAILY_REPORTS: 300,                 // denuncias al día, entre todos
  DAILY_SUGGESTIONS: 300,             // sugerencias de sección al día, entre todos
  DAILY_RATINGS: 2000,                // valoraciones al día, entre todos
  REPORTS_TO_HIDE: 3,                 // con tantas denuncias, se oculta hasta que lo revises
  SUGGESTIONS_TO_MOVE: 3,             // con tantas sugerencias de la misma sección, se mueve a ella
  MAX_RECORDS: 60000,                 // registros de datos como mucho en un paquete
  DATA_KINDS: ['countries', 'leagues', 'stadiums', 'teams', 'players', 'competitions'],
  DATA_META: ['schema', 'exported'],
  FOLDER_NAME: 'ByteBall · Paquetes',
  ALLOWED_FILES: ['pack.json', 'data/overrides.json', 'formations/formations.json'],
  USER_CATEGORIES: ['temporadas', 'equipos', 'comunidad'],
  PACK_FORMAT: 'byteball-pack',
  LINK_FORMAT: 'byteball-pack-link',
  DETAIL_FOLDER: 'detalles',          // lo que trae cada paquete en detalle (lo lee VER DETALLES)
  MIGRATE_SECONDS: 15                  // al abrir la lista, rehace como mucho tanto los de antes
};

// Versión de "Qué trae" y del detalle: los paquetes con una anterior se rehacen solos (listPublic_).
var DETAIL_VERSION = 3;

var HEADERS = ['id', 'estado', 'oficial', 'categoria', 'nombre', 'autor', 'descripcion', 'contenido',
  'bytes', 'fecha', 'copias', 'denuncias', 'descargas', 'motivos', 'sugerencias', 'origen', 'resumen', 'llave',
  'votos', 'estrellas', 'detalle'];
var COL = {};
HEADERS.forEach(function (name, i) { COL[name] = i; });

var STATE_PUBLISHED = 'publicado';
var STATE_HIDDEN = 'oculto';
var STATE_REMOVED = 'retirado';


// --- Instalación y menú de la hoja ----------------------------------------------------------------

/** Ejecútalo una vez desde el editor (o el menú ByteBall): crea las carpetas y prepara la hoja. */
function instalar() {
  var props = PropertiesService.getScriptProperties();
  var book = SpreadsheetApp.getActiveSpreadsheet();
  props.setProperty('SHEET_ID', book.getId());
  var sheet = book.getSheetByName('Paquetes') || book.insertSheet('Paquetes');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  var states = SpreadsheetApp.newDataValidation().requireValueInList([STATE_PUBLISHED, STATE_HIDDEN, STATE_REMOVED], true).build();
  sheet.getRange(2, COL.estado + 1, 2000, 1).setDataValidation(states);
  sheet.getRange(2, COL.oficial + 1, 2000, 1).insertCheckboxes();
  var root = folderByName_(DriveApp.getRootFolder(), CONFIG.FOLDER_NAME);
  var copies = [];
  for (var i = 1; i <= CONFIG.COPIES; i++) {
    copies.push(folderByName_(root, 'copia ' + i).getId());
  }
  props.setProperty('COPY_FOLDERS', JSON.stringify(copies));
  return 'Listo: carpeta "' + CONFIG.FOLDER_NAME + '" con ' + CONFIG.COPIES + ' copias y la hoja "Paquetes".';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('ByteBall')
    .addItem('Aplicar retiradas (borra sus archivos)', 'aplicarRetiradas')
    .addItem('Instalar (solo la primera vez)', 'instalarDesdeMenu')
    .addToUi();
}

function instalarDesdeMenu() {
  SpreadsheetApp.getUi().alert(instalar());
}

/** Los paquetes con estado "retirado": sus archivos a la papelera (ya no se pueden bajar). */
function aplicarRetiradas() {
  var sheet = sheet_();
  var values = sheet.getDataRange().getValues();
  var done = 0;
  for (var r = 1; r < values.length; r++) {
    if (values[r][COL.estado] !== STATE_REMOVED || !values[r][COL.copias]) continue;
    String(values[r][COL.copias]).split(',').forEach(function (id) {
      try { DriveApp.getFileById(id).setTrashed(true); } catch (err) { /* ya no estaba */ }
    });
    trashDetail_(values[r][COL.detalle]);
    sheet.getRange(r + 1, COL.copias + 1).setValue('');
    if (COL.detalle < values[r].length) sheet.getRange(r + 1, COL.detalle + 1).setValue('');
    done++;
  }
  SpreadsheetApp.getUi().alert(done + ' paquete(s) retirado(s): sus archivos están en la papelera de Drive.');
}


// --- Web: leer ------------------------------------------------------------------------------------

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.pack) return json_(packCard_(String(p.pack)));
    if (p.action === 'list') return json_({ ok: true, version: DETAIL_VERSION, packs: listPublic_() });
    if (p.action === 'detail') return detailResponse_(String(p.id || ''));
    if (p.action === 'catalog') return json_(catalog_());
    return json_({ ok: true, service: 'byteball-packs' });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  }
}

/** Lo que ve la página: los publicados (sin los archivos). Los subidos con una versión anterior del
 * programa rehacen su "Qué trae" (como mucho MIGRATE_SECONDS por vez; los demás, la próxima). */
function listPublic_() {
  var published = rows_().filter(function (row) { return row.estado === STATE_PUBLISHED; });
  var stale = published.filter(function (row) { return summaryVersion_(row) < DETAIL_VERSION && row.copias; });
  if (stale.length) {
    var lock = LockService.getScriptLock();
    if (lock.tryLock(1000)) {
      try {
        var start = Date.now();
        for (var i = 0; i < stale.length && (Date.now() - start) / 1000 < CONFIG.MIGRATE_SECONDS; i++) {
          try { refreshDetail_(stale[i]); } catch (err) { /* su archivo no se lee: queda el de antes */ }
        }
      } finally {
        lock.releaseLock();
      }
    }
  }
  return published.map(publicInfo_);
}

function summaryVersion_(row) {
  try { return Number((JSON.parse(row.resumen || '{}') || {}).v) || 0; } catch (err) { return 0; }
}

/** Rehace el detalle y el resumen de una fila desde su paquete (la primera copia que se lea). */
function refreshDetail_(row) {
  var ids = String(row.copias || '').split(',').filter(String);
  for (var i = 0; i < ids.length; i++) {
    var bytes;
    try { bytes = DriveApp.getFileById(ids[i]).getBlob().getBytes(); } catch (err) { continue; }
    var check = checkPack_(bytes);
    if (!check.ok) continue;
    var detail = detailFromPack_(check.data, check.formations, check.info);
    var fileId = saveDetail_(row.id, detail, row.detalle);
    var summary = summaryOf_(detail);
    var found = findRow_(row.id);
    if (!found) return;
    found.sheet.getRange(found.index + 1, COL.resumen + 1).setValue(JSON.stringify(summary));
    found.sheet.getRange(found.index + 1, COL.detalle + 1).setValue(fileId);
    row.resumen = JSON.stringify(summary);
    row.detalle = fileId;
    return;
  }
}

/** El detalle de un paquete publicado, tal cual se guardó (o rehecho si aún no lo tiene). */
function detailResponse_(id) {
  var found = findRow_(id);
  if (!found || found.row.estado !== STATE_PUBLISHED) return json_({ ok: false, error: 'not_found' });
  var text = '';
  if (found.row.detalle) {
    try { text = DriveApp.getFileById(String(found.row.detalle)).getBlob().getDataAsString('UTF-8'); } catch (err) { text = ''; }
  }
  if (!text) {
    refreshDetail_(found.row);
    if (!found.row.detalle) return json_({ ok: false, error: 'not_found' });
    text = DriveApp.getFileById(String(found.row.detalle)).getBlob().getDataAsString('UTF-8');
  }
  return ContentService.createTextOutput('{"ok":true,"detail":' + text + '}').setMimeType(ContentService.MimeType.JSON);
}

/** Guarda el detalle en la carpeta "detalles" (en lugar del de antes, si lo había). Su id. */
function saveDetail_(packId, detail, previousId) {
  if (previousId) {
    try { DriveApp.getFileById(String(previousId)).setTrashed(true); } catch (err) { /* ya no estaba */ }
  }
  return detailFolder_().createFile(packId + '.json', JSON.stringify(detail), MimeType.PLAIN_TEXT).getId();
}

function detailFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('DETAIL_FOLDER');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (err) { /* la borraron: otra */ }
  }
  var folder = folderByName_(folderByName_(DriveApp.getRootFolder(), CONFIG.FOLDER_NAME), CONFIG.DETAIL_FOLDER);
  props.setProperty('DETAIL_FOLDER', folder.getId());
  return folder;
}

function publicInfo_(row) {
  var contents = {};
  try { contents = JSON.parse(row.contenido || '{}'); } catch (err) { contents = {}; }
  var summary = {};
  try { summary = JSON.parse(row.resumen || '{}') || {}; } catch (err) { summary = {}; }
  return {
    id: row.id, official: row.oficial === true, category: row.categoria, name: row.nombre, author: row.autor,
    description: row.descripcion, contents: contents, bytes: Number(row.bytes) || 0,
    date: row.fecha instanceof Date ? row.fecha.toISOString() : String(row.fecha), downloads: Number(row.descargas) || 0,
    summary: summary, source: row.origen || '',
    votes: Number(row.votos) || 0,
    rating: Number(row.votos) > 0 ? Math.round(Number(row.estrellas) / Number(row.votos) * 10) / 10 : 0
  };
}

/** El catálogo del juego (data/packs.json, index_url): solo los oficiales. */
function catalog_() {
  var url = ScriptApp.getService().getUrl();
  var packs = rows_().filter(function (row) {
    return row.estado === STATE_PUBLISHED && row.oficial === true;
  }).map(function (row) {
    var info = publicInfo_(row);
    return { name: info.name, author: info.author, description: info.description, url: url + '?pack=' + row.id, contents: info.contents };
  });
  return { packs: packs };
}

/** La ficha de un enlace: el nombre y las copias (empezando por una distinta cada vez). */
function packCard_(id) {
  var found = findRow_(id);
  if (!found || found.row.estado !== STATE_PUBLISHED || !found.row.copias) {
    return { format: CONFIG.LINK_FORMAT, ok: false, error: 'retirado' };
  }
  var ids = String(found.row.copias).split(',');
  var downloads = (Number(found.row.descargas) || 0) + 1;
  found.sheet.getRange(found.index + 1, COL.descargas + 1).setValue(downloads);
  var start = downloads % ids.length;
  var mirrors = [];
  for (var i = 0; i < ids.length; i++) {
    mirrors.push('https://drive.usercontent.google.com/download?id=' + ids[(start + i) % ids.length] + '&export=download&confirm=t');
  }
  return { format: CONFIG.LINK_FORMAT, ok: true, id: found.row.id, name: found.row.nombre, mirrors: mirrors };
}


// --- Web: subir y denunciar -----------------------------------------------------------------------

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad_request' });
  }
  if (body.website) return json_({ ok: true });  // el campo trampa: solo lo rellenan los robots
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return json_({ ok: false, error: 'busy' });
  try {
    if (body.action === 'upload') return json_(upload_(body));
    if (body.action === 'report') return json_(report_(body));
    if (body.action === 'suggest') return json_(suggest_(body));
    if (body.action === 'delete') return json_(deleteOwn_(body));
    if (body.action === 'rate') return json_(rate_(body));
    return json_({ ok: false, error: 'bad_request' });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function upload_(body) {
  var name = clean_(body.name, 40);
  var author = clean_(body.author, 30);
  var description = clean_(body.description, 300);
  var category = String(body.category || '');
  if (!name || !author) return { ok: false, error: 'missing_fields' };
  if (CONFIG.USER_CATEGORIES.indexOf(category) < 0) return { ok: false, error: 'bad_category' };
  if (body.accept !== true) return { ok: false, error: 'terms' };
  if (!underDailyLimit_('uploads', CONFIG.DAILY_UPLOADS)) return { ok: false, error: 'daily_limit' };
  var bytes;
  try {
    bytes = Utilities.base64Decode(String(body.file || ''));
  } catch (err) {
    return { ok: false, error: 'not_a_pack' };
  }
  if (bytes.length > CONFIG.MAX_BYTES) return { ok: false, error: 'too_big' };
  var check = checkPack_(bytes);
  if (!check.ok) return check;
  var id = newId_();
  var files = [];
  JSON.parse(PropertiesService.getScriptProperties().getProperty('COPY_FOLDERS') || '[]').forEach(function (folderId, i) {
    var file = DriveApp.getFolderById(folderId).createFile(Utilities.newBlob(bytes, 'application/zip', id + '.bytepack'));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    files.push(file.getId());
  });
  if (files.length === 0) return { ok: false, error: 'not_installed' };
  var row = [];
  row[COL.id] = id;
  row[COL.estado] = STATE_PUBLISHED;
  row[COL.oficial] = false;
  row[COL.categoria] = category;
  row[COL.nombre] = name;
  row[COL.autor] = author;
  row[COL.descripcion] = description;
  row[COL.contenido] = JSON.stringify(check.contents);
  row[COL.bytes] = bytes.length;
  row[COL.fecha] = new Date();
  row[COL.copias] = files.join(',');
  row[COL.denuncias] = 0;
  row[COL.descargas] = 0;
  row[COL.motivos] = '';
  row[COL.sugerencias] = '';
  row[COL.origen] = body.source === 'juego' ? 'juego' : 'página';
  // Qué trae (lo mismo desde el juego que desde la página): sacado de sus datos; la página pone los
  // nombres de fábrica de lo que solo va por su id (data/base.json).
  var detail = detailFromPack_(check.data, check.formations, check.info);
  row[COL.resumen] = JSON.stringify(summaryOf_(detail));
  row[COL.detalle] = saveDetail_(id, detail, '');
  // La llave para quitarlo: solo la recibe quien lo sube; aquí se guarda su huella, no la llave.
  var key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  row[COL.llave] = keyHash_(key);
  row[COL.votos] = 0;
  row[COL.estrellas] = 0;
  sheet_().appendRow(row);
  countToday_('uploads');
  return { ok: true, id: id, key: key, link: ScriptApp.getService().getUrl() + '?pack=' + id };
}

/** Que sea un .bytepack de verdad y solo con datos y formaciones. */
function checkPack_(bytes) {
  var parts;
  try {
    parts = Utilities.unzip(Utilities.newBlob(bytes, 'application/zip', 'pack.zip'));
  } catch (err) {
    return { ok: false, error: 'not_a_pack' };
  }
  var found = {};
  for (var i = 0; i < parts.length; i++) {
    var fileName = parts[i].getName();
    if (/\/$/.test(fileName)) continue;
    if (CONFIG.ALLOWED_FILES.indexOf(fileName) < 0) {
      if (/\.(ogg|mp3|wav|flac|m4a|aac|opus)$/i.test(fileName)) return { ok: false, error: 'audio_soon' };
      if (/\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(fileName)) return { ok: false, error: 'images_soon' };
      return { ok: false, error: 'not_allowed' };
    }
    var parsed;
    try {
      parsed = JSON.parse(parts[i].getDataAsString('UTF-8'));
    } catch (err) {
      return { ok: false, error: 'not_a_pack' };
    }
    found[fileName] = parsed;
  }
  var info = found['pack.json'];
  if (!isObject_(info) || info.format !== CONFIG.PACK_FORMAT) return { ok: false, error: 'not_a_pack' };
  if (!found['data/overrides.json'] && !found['formations/formations.json']) return { ok: false, error: 'empty_pack' };
  if (found['data/overrides.json'] && !goodData_(found['data/overrides.json'])) return { ok: false, error: 'bad_data' };
  if (found['formations/formations.json'] && !goodFormations_(found['formations/formations.json'])) return { ok: false, error: 'bad_data' };
  var listed = info.contents || {};
  return {
    ok: true,
    data: found['data/overrides.json'] || {},
    formations: found['formations/formations.json'] || {},
    info: info,
    contents: {
      data: found['data/overrides.json'] ? (Number(listed.data) || 0) : 0,
      formations: found['formations/formations.json'] ? (Number(listed.formations) || 0) : 0,
      crests: 0,
      music: 0
    }
  };
}

function report_(body) {
  var id = String(body.id || '');
  var reason = clean_(body.reason, 300);
  if (!id || !reason) return { ok: false, error: 'missing_fields' };
  if (!underDailyLimit_('reports', CONFIG.DAILY_REPORTS)) return { ok: false, error: 'daily_limit' };
  var found = findRow_(id);
  if (!found) return { ok: false, error: 'not_found' };
  var count = (Number(found.row.denuncias) || 0) + 1;
  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  var reasons = (stamp + ': ' + reason + '\n' + String(found.row.motivos || '')).slice(0, 4000);
  var line = found.index + 1;
  found.sheet.getRange(line, COL.denuncias + 1).setValue(count);
  found.sheet.getRange(line, COL.motivos + 1).setValue(reasons);
  var hidden = false;
  if (count >= CONFIG.REPORTS_TO_HIDE && found.row.estado === STATE_PUBLISHED && found.row.oficial !== true) {
    found.sheet.getRange(line, COL.estado + 1).setValue(STATE_HIDDEN);
    hidden = true;
  }
  countToday_('reports');
  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'ByteBall · Denuncia: ' + found.row.nombre,
      'Paquete: ' + found.row.nombre + ' (' + id + ')\nAutor: ' + found.row.autor + '\nDenuncias: ' + count +
      (hidden ? ' (oculto hasta que lo revises)' : '') + '\nMotivo: ' + reason +
      '\n\nPara retirarlo: en la hoja, estado "retirado" y menú ByteBall > Aplicar retiradas.' +
      '\nPara volver a mostrarlo: estado "publicado".');
  } catch (err) { /* sin cuota de correo hoy: queda en la hoja */ }
  return { ok: true };
}


/** Otra sección para un paquete (no es una denuncia): con varias iguales, se mueve sola. */
function suggest_(body) {
  var id = String(body.id || '');
  var category = String(body.category || '');
  if (!id || CONFIG.USER_CATEGORIES.indexOf(category) < 0) return { ok: false, error: 'missing_fields' };
  if (!underDailyLimit_('suggestions', CONFIG.DAILY_SUGGESTIONS)) return { ok: false, error: 'daily_limit' };
  var found = findRow_(id);
  if (!found) return { ok: false, error: 'not_found' };
  if (found.row.categoria === category) return { ok: true, moved: false };
  var votes = {};
  try { votes = JSON.parse(found.row.sugerencias || '{}') || {}; } catch (err) { votes = {}; }
  votes[category] = (Number(votes[category]) || 0) + 1;
  var line = found.index + 1;
  var moved = false;
  if (votes[category] >= CONFIG.SUGGESTIONS_TO_MOVE && found.row.oficial !== true) {
    found.sheet.getRange(line, COL.categoria + 1).setValue(category);
    votes = {};
    moved = true;
  }
  found.sheet.getRange(line, COL.sugerencias + 1).setValue(Object.keys(votes).length ? JSON.stringify(votes) : '');
  countToday_('suggestions');
  return { ok: true, moved: moved };
}


/** Quien lo subió lo quita (con su llave): deja de verse y sus archivos van a la papelera. */
function deleteOwn_(body) {
  var id = String(body.id || '');
  var key = String(body.key || '');
  if (!id || !key) return { ok: false, error: 'missing_fields' };
  var found = findRow_(id);
  if (!found || !found.row.llave || found.row.llave !== keyHash_(key)) return { ok: false, error: 'bad_key' };
  var line = found.index + 1;
  String(found.row.copias || '').split(',').filter(String).forEach(function (fileId) {
    try { DriveApp.getFileById(fileId).setTrashed(true); } catch (err) { /* ya no estaba */ }
  });
  trashDetail_(found.row.detalle);
  found.sheet.getRange(line, COL.estado + 1).setValue(STATE_REMOVED);
  found.sheet.getRange(line, COL.copias + 1).setValue('');
  found.sheet.getRange(line, COL.detalle + 1).setValue('');
  found.sheet.getRange(line, COL.motivos + 1).setValue(('Quitado por quien lo subió.\n' + String(found.row.motivos || '')).slice(0, 4000));
  return { ok: true };
}


/** Una valoración de 1 a 5 estrellas (la página y el juego recuerdan que ya se votó). */
function rate_(body) {
  var id = String(body.id || '');
  var stars = Math.round(Number(body.stars) || 0);
  if (!id || stars < 1 || stars > 5) return { ok: false, error: 'missing_fields' };
  if (!underDailyLimit_('ratings', CONFIG.DAILY_RATINGS)) return { ok: false, error: 'daily_limit' };
  var found = findRow_(id);
  if (!found || found.row.estado !== STATE_PUBLISHED) return { ok: false, error: 'not_found' };
  var votes = (Number(found.row.votos) || 0) + 1;
  var total = (Number(found.row.estrellas) || 0) + stars;
  var line = found.index + 1;
  found.sheet.getRange(line, COL.votos + 1).setValue(votes);
  found.sheet.getRange(line, COL.estrellas + 1).setValue(total);
  countToday_('ratings');
  return { ok: true, votes: votes, rating: Math.round(total / votes * 10) / 10 };
}


// --- Ayudas ---------------------------------------------------------------------------------------

function trashDetail_(fileId) {
  if (!fileId) return;
  try { DriveApp.getFileById(String(fileId)).setTrashed(true); } catch (err) { /* ya no estaba */ }
}

function keyHash_(key) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, key, Utilities.Charset.UTF_8).map(function (b) {
    return ('0' + (b & 0xff).toString(16)).slice(-2);
  }).join('');
}

// --- Qué trae: el detalle y el resumen de un paquete ------------------------------------------------
// Los ids que empiezan por USR_ son lo creado (equipos, jugadores, ligas...): nuevo. Los demás son los
// de fábrica que el paquete cambia; la página pone sus nombres de fábrica (data/base.json).

var TEAM_FIELDS = ['name', 'short_name', 'kits', 'crest_shape', 'stadium', 'league', 'country', 'prestige',
  'formation', 'roles', 'lineup', 'squad', 'rest_of_world', 'players'];
var PLAYER_FIELDS = ['name', 'number', 'position', 'team', 'nationality', 'age', 'foot', 'height', 'sex',
  'appearance', 'attributes', 'traits'];
// La media de un jugador según su puesto (los pesos del juego: data/catalogs/positions.json).
var POSITION_WEIGHTS = {
  POR: { goalkeeper: 50, physical: 20, speed: 15, defense: 15 },
  DEF: { defense: 40, physical: 25, speed: 20, pass: 15 },
  MED: { pass: 35, physical: 20, speed: 20, defense: 15, shoot: 10 },
  DEL: { shoot: 40, speed: 30, pass: 20, physical: 10 }
};
var FORMATS = ['FUTBOL_11', 'FUTBOL_7', 'ARCADE_5', 'STREET_5', 'STREET_5_MINI'];  // data/tuning/pitch_formats.json

function isCreated_(id) {
  return /^USR_/.test(String(id));
}

function knownFields_(record, known) {
  return Object.keys(record).filter(function (key) { return known.indexOf(key) >= 0; });
}

function color_(value) {
  return /^#[0-9a-fA-F]{6}$/.test(String(value || '')) ? String(value) : '';
}

function number_(value, max) {
  var n = Math.round(Number(value) || 0);
  return n > 0 && n <= max ? n : 0;
}

function overall_(record) {
  var weights = POSITION_WEIGHTS[record.position];
  if (!weights || !isObject_(record.attributes)) return 0;
  var total = 0;
  var sum = 0;
  Object.keys(weights).forEach(function (attribute) {
    total += weights[attribute];
    sum += (Number(record.attributes[attribute]) || 0) * weights[attribute];
  });
  return total ? Math.round(sum / total) : 0;
}

/** Un jugador: [id, nombre, puesto, dorsal, edad, media, equipo, campos que cambia separados por comas]. */
function playerRow_(id, record) {
  return [clean_(id, 40), clean_(record.name, 40), POSITION_WEIGHTS[record.position] ? record.position : '',
    number_(record.number, 99), number_(record.age, 60), overall_(record), clean_(record.team, 40),
    knownFields_(record, PLAYER_FIELDS).join(',')];
}

/** Los créditos de pack.json (licencia, créditos y fuentes), limpios: textos cortos y solo enlaces web. */
function packInfo_(info) {
  info = isObject_(info) ? info : {};
  var out = {};
  if (info.license) out.license = clean_(info.license, 40);
  if (Array.isArray(info.credits)) {
    out.credits = info.credits.slice(0, 12).map(function (item) { return clean_(item, 240); }).filter(String);
  }
  if (Array.isArray(info.sources)) {
    out.sources = info.sources.slice(0, 60).map(function (item) { return String(item || '').trim(); }).filter(function (url) {
      return /^https?:\/\/[^\s"'<>]{3,300}$/.test(url);
    });
  }
  return out;
}

/** Lo que trae un paquete en detalle: equipos (con sus plantillas), jugadores sueltos, ligas, estadios,
 * países, copas, formaciones (con dónde va cada uno) y los créditos. */
function detailFromPack_(data, formations, info) {
  data = isObject_(data) ? data : {};
  var teams = isObject_(data.teams) ? data.teams : {};
  var players = isObject_(data.players) ? data.players : {};
  var detail = { v: DETAIL_VERSION, info: packInfo_(info), teams: [], players: [], leagues: [], stadiums: [],
    countries: [], competitions: [], formations: [] };
  var squads = {};
  Object.keys(players).forEach(function (id) {
    var record = isObject_(players[id]) ? players[id] : {};
    var row = playerRow_(id, record);
    var team = String(record.team || '');
    if (team && Object.prototype.hasOwnProperty.call(teams, team)) {
      (squads[team] = squads[team] || []).push(row);
    } else {
      detail.players.push(row);
    }
  });
  Object.keys(teams).forEach(function (id) {
    var record = isObject_(teams[id]) ? teams[id] : {};
    var team = { id: clean_(id, 40), isNew: isCreated_(id), fields: knownFields_(record, TEAM_FIELDS) };
    if (record.name) team.name = clean_(record.name, 40);
    if (record.short_name) team.short = clean_(record.short_name, 6);
    if (record.country) team.country = clean_(record.country, 8);
    if (typeof record.league === 'string' && record.league) team.league = clean_(record.league, 40);
    if (record.rest_of_world === true) team.rest = true;
    if (isObject_(record.kits) && isObject_(record.kits.home) && isObject_(record.kits.home.colors)) {
      var colors = [color_(record.kits.home.colors.primary), color_(record.kits.home.colors.secondary)].filter(String);
      if (colors.length) team.colors = colors;
    }
    if (Array.isArray(record.lineup)) team.xi = record.lineup.slice(0, 11).map(function (item) { return clean_(item, 40); });
    if (isObject_(record.roles) && record.roles.captain) team.captain = clean_(record.roles.captain, 40);
    if (Array.isArray(record.squad)) team.callups = record.squad.length;
    team.players = (squads[id] || []).sort(function (a, b) { return (a[3] || 99) - (b[3] || 99); });
    detail.teams.push(team);
  });
  ['leagues', 'stadiums', 'countries', 'competitions'].forEach(function (kind) {
    var table = isObject_(data[kind]) ? data[kind] : {};
    Object.keys(table).forEach(function (id) {
      var record = isObject_(table[id]) ? table[id] : {};
      var item = { id: clean_(id, 40) };
      if (isCreated_(id)) item.isNew = true;
      if (record.name) item.name = clean_(record.name, 60);
      if (kind === 'leagues') {
        if (record.country) item.country = clean_(record.country, 8);
        if (Array.isArray(record.teams)) item.teams = record.teams.length;
      }
      if (kind === 'stadiums') {
        if (record.city) item.city = clean_(record.city, 40);
        if (record.capacity) item.capacity = number_(record.capacity, 300000);
      }
      detail[kind].push(item);
    });
  });
  var items = isObject_(formations) && Array.isArray(formations.items) ? formations.items : [];
  items.slice(0, 200).forEach(function (item) {
    if (!isObject_(item)) return;
    var slots = (Array.isArray(item.slots) ? item.slots : []).slice(0, 11).filter(isObject_).map(function (slot) {
      var at = Array.isArray(slot.attack) ? slot.attack : [];
      return [POSITION_WEIGHTS[slot.position] ? slot.position : '', Math.max(0, Math.min(1, Number(at[0]) || 0)), Math.max(0, Math.min(1, Number(at[1]) || 0))];
    });
    detail.formations.push({ name: clean_(item.name, 40), format: FORMATS.indexOf(item.format) >= 0 ? item.format : '', slots: slots });
  });
  return detail;
}

/** "Qué trae" para la tarjeta: cuántos de cada cosa y los primeros nombres; more: si VER DETALLES
 * enseña algo más. */
function summaryOf_(detail) {
  var out = { v: DETAIL_VERSION };
  var created = detail.teams.filter(function (team) { return team.isNew; });
  var changed = detail.teams.filter(function (team) { return !team.isNew; });
  var inTeams = 0;
  var newPlayers = 0;
  var changedPlayers = 0;
  var playerFields = {};
  var allPlayers = detail.players.slice();
  detail.teams.forEach(function (team) { allPlayers = allPlayers.concat(team.players); });
  allPlayers.forEach(function (row) {
    if (isCreated_(row[0])) newPlayers++; else changedPlayers++;
    String(row[7] || '').split(',').filter(String).forEach(function (field) { playerFields[field] = (playerFields[field] || 0) + 1; });
  });
  created.forEach(function (team) { inTeams += team.players.length; });
  if (created.length) {
    out.teams_new = created.length;
    out.new_list = created.slice(0, 6).map(function (team) { return { name: team.name || team.id, players: team.players.length }; });
    out.new_players_in_teams = inTeams;
  }
  if (changed.length) {
    var fields = {};
    changed.forEach(function (team) {
      team.fields.forEach(function (field) { fields[field] = (fields[field] || 0) + 1; });
      if (team.players.length) fields.players = (fields.players || 0) + 1000;  // trae su plantilla: primero
    });
    out.teams_changed = changed.length;
    out.changed_list = changed.slice(0, 6).map(function (team) { return team.name ? { id: team.id, name: team.name } : { id: team.id }; });
    out.changed_fields = topKeys_(fields, 4);
    out.national = changed.every(function (team) { return /^NAT_/.test(team.id); });
  }
  if (newPlayers > inTeams) out.players_new = newPlayers - inTeams;
  if (changedPlayers) {
    out.players_changed = changedPlayers;
    out.player_fields = topKeys_(playerFields, 3);
  }
  var newLeagues = detail.leagues.filter(function (item) { return item.isNew; });
  if (newLeagues.length) out.leagues_new = newLeagues.length;
  if (detail.leagues.length - newLeagues.length) out.leagues_changed = detail.leagues.length - newLeagues.length;
  if (detail.leagues.length) {
    out.league_list = detail.leagues.slice(0, 4).map(function (item) { return item.name ? { id: item.id, name: item.name } : { id: item.id }; });
  }
  ['stadiums', 'countries', 'competitions'].forEach(function (kind) {
    if (detail[kind].length) out[kind] = detail[kind].length;
  });
  if (detail.formations.length) {
    out.formations = detail.formations.length;
    out.formation_list = detail.formations.slice(0, 4).map(function (item) { return item.name; });
  }
  out.more = detail.teams.some(function (team) { return team.players.length > 0; }) || detail.teams.length > 6 ||
    detail.players.length > 0 || detail.leagues.length > 4 || detail.stadiums.length > 0 || detail.countries.length > 0 ||
    detail.competitions.length > 0 || detail.formations.length > 0 || !!(detail.info.credits && detail.info.credits.length);
  return out;
}

/** Las claves más repetidas de un recuento (como mucho max). */
function topKeys_(counts, max) {
  return Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, max);
}

function isObject_(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** data/overrides.json con la forma de un archivo de cambios del juego: solo tipos conocidos, cada
 * uno con registros {id: {campos}} de ids cortos, y no demasiados. */
function goodData_(data) {
  if (!isObject_(data)) return false;
  var total = 0;
  var keys = Object.keys(data);
  for (var k = 0; k < keys.length; k++) {
    var kind = keys[k];
    if (CONFIG.DATA_META.indexOf(kind) >= 0) continue;
    if (CONFIG.DATA_KINDS.indexOf(kind) < 0 || !isObject_(data[kind])) return false;
    var ids = Object.keys(data[kind]);
    for (var i = 0; i < ids.length; i++) {
      if (ids[i].length === 0 || ids[i].length > 40 || !isObject_(data[kind][ids[i]])) return false;
    }
    total += ids.length;
  }
  return total > 0 && total <= CONFIG.MAX_RECORDS;
}

function goodFormations_(data) {
  if (!isObject_(data) || !Array.isArray(data.items) || data.items.length > 200) return false;
  for (var i = 0; i < data.items.length; i++) {
    if (!isObject_(data.items[i])) return false;
  }
  return true;
}

function json_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

var sheetCache_ = null;

function sheet_() {
  if (sheetCache_) return sheetCache_;
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  var book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName('Paquetes');
  // Las columnas nuevas de una versión más nueva del programa: sus títulos, al final.
  if (sheet && sheet.getLastColumn() < HEADERS.length) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  }
  sheetCache_ = sheet;
  return sheet;
}

function rows_() {
  var values = sheet_().getDataRange().getValues();
  var out = [];
  for (var r = 1; r < values.length; r++) {
    if (values[r][COL.id]) out.push(toRow_(values[r]));
  }
  return out;
}

function findRow_(id) {
  var sheet = sheet_();
  var values = sheet.getDataRange().getValues();
  for (var r = 1; r < values.length; r++) {
    if (String(values[r][COL.id]) === id) return { sheet: sheet, index: r, row: toRow_(values[r]) };
  }
  return null;
}

function toRow_(values) {
  var row = {};
  HEADERS.forEach(function (name, i) { row[name] = values[i]; });
  return row;
}

function clean_(value, max) {
  return String(value || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function newId_() {
  return Utilities.getUuid().replace(/-/g, '').slice(0, 12);
}

function folderByName_(parent, name) {
  var found = parent.getFoldersByName(name);
  return found.hasNext() ? found.next() : parent.createFolder(name);
}

function todayKey_(kind) {
  return kind + '_' + Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd');
}

function underDailyLimit_(kind, limit) {
  return (Number(PropertiesService.getScriptProperties().getProperty(todayKey_(kind))) || 0) < limit;
}

function countToday_(kind) {
  var props = PropertiesService.getScriptProperties();
  var key = todayKey_(kind);
  props.setProperty(key, String((Number(props.getProperty(key)) || 0) + 1));
}
