// Planetarium · recebe o formulário "Novidades" e grava na planilha.
// Cole em Extensões → Apps Script da planilha e publique como App da Web (veja docs/FORMULARIO.md).
const ABA = 'Inscritos';

function doPost(e) {
  const p = (e && e.parameter) || {};
  const limpa = (v, n) => {
    let t = String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
    if (/^[=+\-@]/.test(t)) t = "'" + t; // evita que o texto vire fórmula na planilha
    return t;
  };
  const nome = limpa(p.nome, 120);
  const email = String(p.email || '').trim().toLowerCase().slice(0, 160);
  if (p.site || p.consent !== 'sim' || !nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return resposta({ ok: false });

  const trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    const aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA);
    if (aba.getLastRow() === 0) aba.appendRow(['Data', 'Nome', 'E-mail', 'Consentimento', 'Origem']);
    const n = aba.getLastRow() - 1;
    const jaExiste = n > 0 && aba.getRange(2, 3, n, 1).getValues().some(r => String(r[0]).toLowerCase() === email);
    if (!jaExiste) aba.appendRow([new Date(), nome, email, 'sim', limpa(p.origem, 40)]);
  } finally {
    trava.releaseLock();
  }
  return resposta({ ok: true });
}

function doGet() {
  return resposta({ ok: true, servico: 'Planetarium · formulário de novidades' });
}

function resposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
