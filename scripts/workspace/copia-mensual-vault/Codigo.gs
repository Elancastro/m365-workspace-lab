/**
 * Copia mensual del Workspace (Gmail + Drive) con Google Vault.
 * - crearExportacionMensual(): día 1 de cada mes, crea las exportaciones en Vault.
 * - revisarExportaciones(): cada 6 horas, comprueba si han terminado y avisa por correo.
 * El Mac descarga después los archivos y los guarda cifrados en las nubes personales.
 * Requiere un proyecto de Google Cloud propio, sin facturación, con solo la API de Google Vault habilitada.
 */
const CONFIG = {
  CUENTA: 'usuario@tudominio.com',     // cuenta cuyo Gmail y Drive se exportan
  AVISOS: 'usuario@tudominio.com',     // destinatario de los avisos
  NOMBRE_ASUNTO: 'Copias mensuales Workspace',
};
const VAULT = 'https://vault.googleapis.com/v1';

function vault_(method, path, body) {
  const opts = {
    method: method,
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true,
  };
  if (body) opts.payload = JSON.stringify(body);
  const res = UrlFetchApp.fetch(VAULT + path, opts);
  const code = res.getResponseCode();
  if (code >= 300) throw new Error('Vault ' + method + ' ' + path + ' -> ' + code + ': ' + res.getContentText());
  const txt = res.getContentText();
  return txt ? JSON.parse(txt) : {};
}

function obtenerAsunto_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('MATTER_ID');
  if (id) {
    try {
      const m = vault_('get', '/matters/' + id);
      if (m.state === 'OPEN') return id;
    } catch (e) { console.warn('Asunto guardado no válido: ' + e); }
  }
  const nuevo = vault_('post', '/matters', {
    name: CONFIG.NOMBRE_ASUNTO,
    description: 'Copias mensuales automáticas de Gmail y Drive de ' + CONFIG.CUENTA,
  });
  props.setProperty('MATTER_ID', nuevo.matterId);
  return nuevo.matterId;
}

function crearExportacionMensual() {
  const matterId = obtenerAsunto_();
  const tz = Session.getScriptTimeZone();
  const tag = Utilities.formatDate(new Date(), tz, 'yyyy-MM');
  const sello = Utilities.formatDate(new Date(), tz, 'yyyyMMdd-HHmm');
  const cuentas = { emails: [CONFIG.CUENTA] };
  const gmail = vault_('post', '/matters/' + matterId + '/exports', {
    name: 'Copia ' + tag + ' Gmail ' + sello,
    query: { corpus: 'MAIL', dataScope: 'ALL_DATA', searchMethod: 'ACCOUNT', accountInfo: cuentas, timeZone: tz },
    exportOptions: { mailOptions: { exportFormat: 'MBOX' }, region: 'ANY' },
  });
  const drive = vault_('post', '/matters/' + matterId + '/exports', {
    name: 'Copia ' + tag + ' Drive ' + sello,
    query: { corpus: 'DRIVE', dataScope: 'ALL_DATA', searchMethod: 'ACCOUNT', accountInfo: cuentas,
             terms: 'owner:' + CONFIG.CUENTA, driveOptions: { includeSharedDrives: false }, timeZone: tz },
    exportOptions: { driveOptions: { includeAccessInfo: false }, region: 'ANY' },
  });
  PropertiesService.getScriptProperties().setProperty('PENDIENTE',
    JSON.stringify({ tag: tag, ids: [gmail.id, drive.id], avisado: false }));
  MailApp.sendEmail(CONFIG.AVISOS, '[Copia mensual] ' + tag + ': exportación iniciada',
    'Se han creado en Vault las exportaciones de Gmail y Drive de ' + CONFIG.CUENTA + ' (' + tag + ').\n' +
    'Cuando terminen, el Mac las descargará y guardará cifradas en tus nubes personales.');
}

function revisarExportaciones() {
  const props = PropertiesService.getScriptProperties();
  const p = JSON.parse(props.getProperty('PENDIENTE') || 'null');
  if (!p || p.avisado) return;
  const matterId = obtenerAsunto_();
  const exps = p.ids.map(function (id) { return vault_('get', '/matters/' + matterId + '/exports/' + id); });
  const estados = exps.map(function (e) { return e.name + ': ' + e.status; }).join('\n');
  if (exps.some(function (e) { return e.status === 'FAILED'; })) {
    p.avisado = true;
    props.setProperty('PENDIENTE', JSON.stringify(p));
    MailApp.sendEmail(CONFIG.AVISOS, '[Copia mensual] ' + p.tag + ': ERROR en la exportación',
      'Alguna exportación de Vault ha fallado:\n\n' + estados + '\n\nRevisa Vault > Asuntos > ' + CONFIG.NOMBRE_ASUNTO + '.');
    return;
  }
  if (exps.every(function (e) { return e.status === 'COMPLETED'; })) {
    p.avisado = true;
    props.setProperty('PENDIENTE', JSON.stringify(p));
    const tam = exps.reduce(function (t, e) { return t + Number((e.stats && e.stats.sizeInBytes) || 0); }, 0);
    MailApp.sendEmail(CONFIG.AVISOS, '[Copia mensual] ' + p.tag + ': exportación lista',
      'Las exportaciones de Vault han terminado (' + Math.round(tam / 1048576) + ' MB).\n\n' + estados +
      '\n\nEl Mac las descargará la próxima vez que esté encendido.');
  }
}

/** Ejecutar una sola vez: crea los activadores (día 1 a las 3:00 y revisión cada 6 horas). */
function instalarActivadores() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('crearExportacionMensual').timeBased().onMonthDay(1).atHour(3).create();
  ScriptApp.newTrigger('revisarExportaciones').timeBased().everyHours(6).create();
}
