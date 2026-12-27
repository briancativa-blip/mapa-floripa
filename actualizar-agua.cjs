// Baja el informe de balneabilidad del IMA (Florianópolis) y lo guarda en agua.js
// Solo reescribe el archivo si el informe cambió.
const fs = require('fs'), path = require('path');
const URL = 'https://balneabilidade.ima.sc.gov.br/relatorio/mapa';
const archivo = path.join(__dirname, 'agua.js');
(async () => {
  const r = await fetch(URL, { method: 'POST', headers: { 'User-Agent': 'Mozilla/5.0 mapa-personal' } });
  if (!r.ok) throw new Error('IMA respondió ' + r.status);
  const todos = JSON.parse(await r.text());
  const pts = todos.filter(p => p.MUNICIPIO === 'Florianópolis').map(p => ({
    b: p.BALNEARIO.replace(/\s+/g, ' ').trim(), l: p.LOCALIZACAO, lat: +p.LATITUDE, lon: +p.LONGITUDE,
    f: p.ULTIMA_COLETA, c: p.CONDICAO
  }));
  if (!pts.length) throw new Error('El IMA no devolvió puntos de Florianópolis');
  try {
    const viejo = fs.readFileSync(archivo, 'utf8').match(/"puntos":(\[.*\])\}/);
    if (viejo && viejo[1] === JSON.stringify(pts)) { console.log('Sin cambios: el informe del IMA es el mismo.'); return; }
  } catch (e) {}
  const out = 'window.AGUA = ' + JSON.stringify({ bajado: new Date().toISOString(), puntos: pts }) + ';\n';
  fs.writeFileSync(archivo, out, 'utf8');
  console.log('Listo: ' + pts.length + ' puntos de Florianópolis guardados en agua.js');
})().catch(e => { console.error('Falló: ' + e.message); process.exitCode = 1; });
