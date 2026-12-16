/**
 * Star Navodaya Coaching – website enquiry form -> Google Sheet
 * Every enquiry is saved as a new row. A separate tab is made for each
 * admission session (April to March), e.g. "Session 2026-27".
 * Paste this whole file into Extensions > Apps Script of your Google Sheet.
 */
var HEADERS = ['दिनांक / Date', 'विद्यार्थी / Student', 'अभिभावक / Parent', 'मोबाइल / Mobile',
               'कोर्स / Course', 'कक्षा / Class', 'गाँव-पता / Address', 'संदेश / Message'];

// Open the /exec link in a browser: if you see "SNC enquiry sheet is connected", the link is correct.
function doGet() {
  return ContentService.createTextOutput('SNC enquiry sheet is connected: ' + SpreadsheetApp.getActiveSpreadsheet().getName());
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = (e && e.parameter) || {};
    if (!p.Student || !p.Mobile) return ContentService.createTextOutput('missing');
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1;
    var session = m >= 4 ? y + '-' + String(y + 1).slice(2) : (y - 1) + '-' + String(y).slice(2);
    var name = 'Session ' + session;
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name, 0);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0b1530').setFontColor('#ffffff');
      sh.setColumnWidths(1, HEADERS.length, 170);
    }
    sh.appendRow([now, clean(p.Student), clean(p.Parent), clean(p.Mobile), clean(p.Course),
                  clean(p.Class), clean(p.Address), clean(p.Message)]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Keeps text safe: limits length and stops values from being read as formulas.
function clean(v) {
  v = String(v || '').slice(0, 400);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// Run this once from the editor (select "testRow" and press Run) to check the setup.
function testRow() {
  doPost({ parameter: { Student: 'Test Student', Parent: 'Test Parent', Mobile: '9999999999',
                        Course: 'नवोदय कक्षा 6 / JNV Class 6', Class: 'कक्षा 5', Address: 'Ghatampur', Message: 'test' } });
}
