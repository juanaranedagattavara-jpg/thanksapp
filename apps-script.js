/**
 * VEINTIOCHO · Google Apps Script backend
 * ------------------------------------------------------
 * 1) Abrí tu Google Sheet
 * 2) Menú: Extensiones → Apps Script
 * 3) Borrá todo y pegá este código
 * 4) Guardá (Ctrl+S). Nombre: "Veintiocho sync"
 * 5) Botón Deploy → New deployment
 *      - Type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6) Copiá la URL que termina en /exec
 * 7) Pegala en Ajustes → Sincronización con Google Sheets
 *
 * Cómo usa tu Sheet:
 * - Crea automáticamente una pestaña "entries" si no existe.
 * - Crea otra pestaña "pings" para registrar conexiones.
 * - No modifica nada de lo que ya tengas en el Sheet.
 */

const ENTRIES_SHEET = 'entries';
const PINGS_SHEET = 'pings';

function doGet(e) {
  const action = (e.parameter.action || '').toLowerCase();
  const user = e.parameter.user || 'anon';

  if (action === 'ping') {
    logPing_(user, 'GET');
    return jsonResponse_({ status: 'ok', message: 'pong', time: new Date().toISOString() });
  }

  if (action === 'list') {
    return jsonResponse_({ status: 'ok', entries: listEntries_(user) });
  }

  return jsonResponse_({ status: 'ok', message: 'veintiocho backend ready' });
}

function doPost(e) {
  const params = e.parameter || {};
  const action = (params.action || '').toLowerCase();
  const user = params.user || 'anon';

  if (action === 'add') {
    addEntry_(user, params);
    return jsonResponse_({ status: 'ok', message: 'entry added' });
  }

  if (action === 'ping') {
    logPing_(user, 'POST');
    return jsonResponse_({ status: 'ok', message: 'pong' });
  }

  return jsonResponse_({ status: 'error', message: 'unknown action' });
}

// ---- helpers ----

function getOrCreateSheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (name === ENTRIES_SHEET) {
      sh.appendRow(['Timestamp', 'User', 'Day', 'Title', 'Date', 'Blessings (JSON)', 'Reflection']);
      sh.setFrozenRows(1);
    }
    if (name === PINGS_SHEET) {
      sh.appendRow(['Timestamp', 'User', 'Method']);
      sh.setFrozenRows(1);
    }
  }
  return sh;
}

function addEntry_(user, p) {
  const sh = getOrCreateSheet_(ENTRIES_SHEET);
  sh.appendRow([
    new Date(),
    user,
    p.day || '',
    p.title || '',
    p.date || '',
    p.blessings || '',
    p.reflection || ''
  ]);
}

function listEntries_(user) {
  const sh = getOrCreateSheet_(ENTRIES_SHEET);
  const data = sh.getDataRange().getValues();
  const out = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!user || row[1] === user) {
      out.push({
        ts: row[0],
        user: row[1],
        day: row[2],
        title: row[3],
        date: row[4],
        blessings: row[5],
        reflection: row[6]
      });
    }
  }
  return out;
}

function logPing_(user, method) {
  const sh = getOrCreateSheet_(PINGS_SHEET);
  sh.appendRow([new Date(), user, method]);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
