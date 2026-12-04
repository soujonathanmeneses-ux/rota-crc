/**
 * Rota CRC — sincronização do progresso entre aparelhos.
 *
 * Cada pessoa tem um código (ex.: RC-7F3K-92QD) gerado pelo app. Cada código é
 * uma linha da aba "progresso". O progresso é guardado como texto JSON dividido
 * em pedaços de até 40 mil caracteres (limite de uma célula é 50 mil).
 *
 * Publicar: Implantar > Nova implantação > Tipo "App da Web"
 *   Executar como: Eu  ·  Quem pode acessar: Qualquer pessoa
 */

const ABA = 'progresso';
const PEDACO = 40000;
const PREFIXO = '~'; // evita que um pedaço começando com "=" vire fórmula

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(['codigo', 'atualizado (ms)', 'atualizado em', 'partes', 'dados']);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
  }
  return sh;
}

function valido_(c) {
  return /^RC-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c || '');
}

function linha_(sh, codigo) {
  const achou = sh.getRange('A:A').createTextFinder(codigo).matchEntireCell(true).findNext();
  return achou ? achou.getRow() : 0;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Lê o progresso de um código: GET ?codigo=RC-XXXX-XXXX
function doGet(e) {
  const codigo = (e.parameter.codigo || '').toUpperCase();
  if (!valido_(codigo)) return json_({ ok: false, erro: 'codigo' });
  const sh = aba_();
  const r = linha_(sh, codigo);
  if (!r) return json_({ ok: true, dados: null, atualizado: 0 });
  const partes = Number(sh.getRange(r, 4).getValue()) || 0;
  if (!partes) return json_({ ok: true, dados: null, atualizado: 0 });
  const texto = sh.getRange(r, 5, 1, partes).getValues()[0]
    .map(function (p) { return String(p).replace(/^~/, ''); })
    .join('');
  return json_({ ok: true, atualizado: Number(sh.getRange(r, 2).getValue()) || 0, dados: JSON.parse(texto) });
}

// Grava o progresso: POST com corpo {codigo, atualizado, dados}
function doPost(e) {
  let corpo;
  try {
    corpo = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, erro: 'json' });
  }
  const codigo = String(corpo.codigo || '').toUpperCase();
  if (!valido_(codigo)) return json_({ ok: false, erro: 'codigo' });
  const texto = JSON.stringify(corpo.dados || {});
  if (texto.length > 2000000) return json_({ ok: false, erro: 'grande' });

  const pedacos = [];
  for (let i = 0; i < texto.length; i += PEDACO) pedacos.push(PREFIXO + texto.slice(i, i + PEDACO));

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = aba_();
    let r = linha_(sh, codigo);
    let antigas = 0;
    if (r) antigas = Number(sh.getRange(r, 4).getValue()) || 0;
    else r = sh.getLastRow() + 1;
    if (antigas > pedacos.length) sh.getRange(r, 5 + pedacos.length, 1, antigas - pedacos.length).clearContent();
    sh.getRange(r, 1, 1, 4).setValues([[codigo, Number(corpo.atualizado) || Date.now(), new Date(), pedacos.length]]);
    const faixa = sh.getRange(r, 5, 1, pedacos.length);
    faixa.setNumberFormat('@');
    faixa.setValues([pedacos]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}
