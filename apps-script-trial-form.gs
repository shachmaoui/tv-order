/**
 * Trial form for the tv-order pages (ar / fr / en).
 *
 * 1) Open the Sheet «Clients TV — Suivi des abonnements» → Extensions → Apps Script.
 * 2) In doPost(e), at the very top, BEFORE any token check, add:
 *
 *      var body = {};
 *      try { body = JSON.parse(e.postData.contents); } catch (err) {}
 *      if (String(body.op || '') === 'trialForm') return trialForm_(body);
 *
 * 3) Paste the function below, save, then Deploy → Manage deployments → edit → New version → Deploy.
 * 4) Put the Web App URL (https://script.google.com/macros/s/…/exec) into TRIAL_FORM_ENDPOINT
 *    at the top of the script in index.html, fr/index.html and en/index.html.
 *
 * It writes one row into the tab «Clients TV commands»:
 *   id | at | op = «جديد» | phone | details | status = «جديد» | result | updated_at
 * No token is needed (public form); it only appends this one row type.
 */
function trialForm_(body) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Clients TV commands');
    if (!sheet) {
      sheet = ss.insertSheet('Clients TV commands');
      sheet.appendRow(['id', 'at', 'op', 'phone', 'details', 'status', 'result', 'updated_at']);
    }
    var name = String(body.name || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 60);
    var phone = String(body.phone || '').replace(/[^0-9]/g, '').slice(0, 17);
    if (name.length < 2 || phone.length < 8 || phone.length > 15) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'bad_fields' })).setMimeType(ContentService.MimeType.JSON);
    }
    var device = String(body.device || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 40);
    var pack = String(body.package || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 40);
    var lang = String(body.lang || '').slice(0, 5);
    var now = new Date();
    var iso = Utilities.formatDate(now, 'Africa/Casablanca', "yyyy-MM-dd'T'HH:mm:ss");
    var id = 'cmd-' + now.getTime() + '-' + Math.floor(Math.random() * 900 + 100);
    var details = ('طلب تجربة من الموقع (' + lang + ') · ' + name + ' · ' + device + ' · ' + pack).slice(0, 400);
    sheet.appendRow([id, iso, 'جديد', phone, details, 'جديد', '', iso]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true, id: id })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
