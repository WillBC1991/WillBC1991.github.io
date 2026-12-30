/* Genera proyectos-wilfrido-becerril.pdf (presentación 16:9) a partir de los datos de index.html.
   Uso (desde la carpeta herramientas):  npm install  &&  node pdf-proyectos.js
   Vuelve a correrlo cada vez que cambien los proyectos. */
const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer-core');

const RAIZ = path.resolve(__dirname, '..');
const SALIDA = path.join(RAIZ, 'proyectos-wilfrido-becerril.pdf');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe',
                'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const {pathToFileURL} = require('url');
const url = f => pathToFileURL(path.join(RAIZ, f)).href;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CORREOS_PDF = ['wilfrido@bsdservicios.mx'];   // correos extra que solo salen en el PDF
// Tecnologías de la portada: [nombre, logo en img/logos/ o vacío]
const STACK_PDF = [['Firebase','firebase.svg'],['Supabase','supabase.svg'],['Google Cloud Run','google.svg'],['SQL / SQLite','sqlite.svg'],['Linux','linux.svg'],['Ubuntu','ubuntu.svg'],['Docker','docker.svg'],['Caddy en Docker','caddy.svg'],['ufw',''],['NAS',''],['Cabeceras de seguridad','']];

function html({PERFIL, PROYECTOS, CATEGORIAS}) {
  const hechos = PROYECTOS.filter(p => !p.proximo);
  const cats = CATEGORIAS.filter(c => c.id);
  const nombreCat = id => (cats.find(c => c.id === id) || {}).nombre || '';
  // Proyectos con muchos módulos se dividen en dos diapositivas
  const orden = cats.flatMap(c => PROYECTOS.filter(p => p.cat === c.id)).flatMap(p => {
    if (!p.modulos || p.modulos.reduce((n, m) => n + m.puntos.length, 0) <= 8) return [p];
    const mitad = Math.max(1, Math.floor((p.modulos.length - 1) / 2));   // la primera lleva la descripción, así que menos módulos
    return [{...p, modulos: p.modulos.slice(0, mitad)},
            {...p, nombre: p.nombre + ' (continuación)', modulos: p.modulos.slice(mitad), texto: '', caso: null, cont: true}];
  }).flatMap(p => p.arquitectura && !p.cont ? [p, {...p, arqSlide: true}] : [p]);   // arquitectura en su propia diapositiva
  const total = orden.length + 2;
  const pie = n => `<footer><span>${esc(PERFIL.nombre)} · Portafolio de proyectos</span><span>${n} / ${total}</span></footer>`;

  const portada = `<section class="slide portada">
    <img class="logo" src="${url('favicon.svg')}" alt="">
    <div class="pt">
      <p class="eyebrow">Portafolio de proyectos</p>
      <h1>Sistemas internos para la operación diaria</h1>
      <p class="lead">${hechos.length} sistemas construidos para RH, nómina, finanzas, operación e infraestructura de TI.</p>
      <div class="autor"><img src="${url(PERFIL.foto)}" alt=""><div><strong>${esc(PERFIL.nombre)}</strong><span>${esc(PERFIL.puesto)} · ${esc(PERFIL.empresa)}</span><span>${[PERFIL.correo, ...CORREOS_PDF].map(esc).join(' · ')}</span><span>willbc1991.github.io</span></div></div>
      <div class="con"><span>Desarrollado con</span>
        <div class="marca"><img src="${url('img/logos/claude.svg')}" alt=""><b>Claude</b></div>
        <div class="marca"><img src="${url('img/logos/google-antigravity.png')}" alt=""><b>Google Antigravity</b></div></div>
      <div class="con stack"><span>Tecnologías</span><div class="pills">${STACK_PDF.map(([n, l]) => `<div class="marca">${l ? `<img src="${url('img/logos/' + l)}" alt="">` : '<i class="pt-dot"></i>'}<b>${esc(n)}</b></div>`).join('')}</div></div>
    </div>
    ${pie(1)}</section>`;

  const indice = `<section class="slide indice"><p class="eyebrow">Contenido</p><h2>Proyectos por área</h2>
    <div class="cols">${cats.map(c => `<div class="col"><h3>${esc(c.nombre)}</h3><ol>${PROYECTOS.filter(p => p.cat === c.id).map(p =>
      `<li><i style="background:${p.color}"></i><div><b>${esc(p.nombre)}</b><span>${esc(p.corto)}</span>${p.proximo ? `<em class="tag prox">Próximamente · ${p.proximo}</em>` : ''}</div></li>`).join('')}</ol></div>`).join('')}</div>
    ${pie(2)}</section>`;

  const diapositivas = orden.map((p, i) => {
    if (p.arqSlide) return `<section class="slide arqs" style="--c:${p.color}">
      <p class="eyebrow">${esc(p.nombre)} · Arquitectura</p><h2>Arquitectura actual</h2><p class="arq-intro">${esc(p.arquitectura.intro)}</p>
      <div class="capas">${p.arquitectura.capas.map((c, n) => `<div class="capa"><small>${n + 1} · ${esc(c.rol)}</small><strong>${esc(c.nombre)}</strong><ul>${c.puntos.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('<i class="flecha">→</i>')}</div>
      ${pie(i + 3)}</section>`;
    const puntos = (p.destacados && !p.cont ? `<ul>${p.destacados.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')
      + (p.modulos ? p.modulos.map(m => `<h4 class="mod">${esc(m.titulo)}</h4><ul>${m.puntos.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('') : '');
    const visual = p.imagen
      ? `<img class="cap" src="${url(p.imagen)}" alt="">`
      : `<div class="mock" style="--c:${p.color}"><i class="lado"></i><div class="area"><i></i><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div></div><span>Captura próximamente</span></div>`;
    return `<section class="slide proy" style="--c:${p.color}">
      <div class="txt"><div class="fit">
        <p class="eyebrow">${esc(nombreCat(p.cat))}</p>
        <h2>${esc(p.nombre)}</h2>
        <p class="corto">${esc(p.corto)}</p>
        <div class="tags">${p.proximo ? `<em class="tag prox">Próximamente · ${p.proximo}</em>` : ''}${p.interno ? '<em class="tag">Uso interno</em>' : ''}${p.url ? `<em class="tag web">${esc(p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</em>` : ''}</div>
        ${p.texto ? `<p class="texto">${esc(p.texto)}</p>` : ''}
        ${puntos ? `<h3>Lo que incluye</h3>${puntos}` : ''}
        ${p.caso ? `<div class="caso"><h3>Caso técnico · ${esc(p.caso.titulo)}</h3><p><b>Problema.</b> ${esc(p.caso.problema)}</p><p><b>Causa.</b> ${esc(p.caso.causa)}</p><p><b>Solución.</b> ${esc(p.caso.solucion)}</p></div>` : ''}
        ${p.privacidad && !p.cont ? `<p class="priv"><b>Privacidad por diseño.</b> ${esc(p.privacidad)}</p>` : ''}
      </div></div>
      <div class="lat">${visual}<h3>Tecnología</h3><div class="chips">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div></div>
      ${pie(i + 3)}</section>`;
  }).join('');

  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@page{size:13.333in 7.5in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#0b0d14}
body{font-family:"Instrument Sans","Segoe UI",sans-serif;color:#e9ebf5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.slide{width:13.333in;height:7.5in;position:relative;overflow:hidden;page-break-after:always;break-after:page;
  background:radial-gradient(120% 90% at 100% 0%,rgba(242,179,61,.10),transparent 55%),radial-gradient(90% 80% at 0% 100%,rgba(90,110,255,.10),transparent 60%),#0b0d14}
h1,h2,h3,h4{font-family:"Bricolage Grotesque","Segoe UI",sans-serif;letter-spacing:-.01em}
.eyebrow{font-size:11pt;text-transform:uppercase;letter-spacing:.14em;color:#f2b33d;font-weight:600}
footer{position:absolute;left:.6in;right:.6in;bottom:.32in;display:flex;justify-content:space-between;font-size:9pt;color:#7d808c;border-top:1px solid rgba(255,255,255,.08);padding-top:.12in}
/* Arquitectura */
.arqs{padding:.6in .6in 0}
.arqs::before{content:"";position:absolute;left:0;top:0;bottom:0;width:.09in;background:var(--c)}
.arqs h2{font-size:30pt;margin:.06in 0 .12in}
.arqs .arq-intro{font-size:14pt;color:#b9bcc8;max-width:10.5in}
.capas{display:flex;align-items:stretch;gap:.14in;margin-top:.45in}
.capa{flex:1;padding:.25in .28in;border-radius:14px;border:1px solid rgba(255,255,255,.12);border-top:4px solid #f2b33d;background:rgba(255,255,255,.04)}
.capa small{display:block;font-size:10pt;text-transform:uppercase;letter-spacing:.12em;color:#f2b33d;font-weight:600}
.capa strong{display:block;font-family:"Bricolage Grotesque",sans-serif;font-size:19pt;margin:.06in 0 .14in}
.capa ul{padding-left:1.1em;font-size:12.5pt;line-height:1.45}
.capa li{margin:.08in 0}
.capa li::marker{color:#f2b33d}
.flecha{align-self:center;font-style:normal;font-size:22pt;color:#f2b33d}
/* Portada */
.portada .logo{position:absolute;right:-1.2in;top:50%;transform:translateY(-50%);width:7.4in;opacity:.05}
.portada .pt{position:absolute;left:.9in;top:.85in;width:10.4in}
.portada h1{max-width:8.6in;font-size:44pt;line-height:1.04;margin:.18in 0 .22in;font-weight:700}
.portada .lead{font-size:16pt;color:#b9bcc8;line-height:1.4}
.autor{display:flex;gap:.22in;align-items:center;margin-top:.6in}
.autor img{width:.95in;height:.95in;border-radius:50%;object-fit:cover;border:2px solid rgba(242,179,61,.6)}
.autor strong{display:block;font-size:16pt;font-family:"Bricolage Grotesque",sans-serif}
.autor span{display:block;font-size:11pt;color:#a5a8b4;margin-top:2px}
.con{display:flex;align-items:center;gap:.28in;margin-top:.5in}
.con>span{font-size:10pt;text-transform:uppercase;letter-spacing:.14em;color:#7d808c}
.marca{display:flex;align-items:center;gap:.1in;padding:.09in .2in;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}
.marca img{height:.32in;width:.32in;object-fit:contain}
.marca b{font-family:"Bricolage Grotesque",sans-serif;font-size:13pt;font-weight:600}
.con.stack{margin-top:.22in;align-items:flex-start}
.con.stack>span{width:2in;flex:none;padding-top:.08in}
.pills{display:flex;flex-wrap:wrap;gap:.1in;width:8.3in}
.pills .marca{padding:.05in .14in;gap:.07in}
.pills .marca img{height:.2in;width:.2in}
.pills .marca b{font-size:10.5pt;font-weight:500}
.pt-dot{width:.08in;height:.08in;border-radius:50%;background:#f2b33d}
.con:not(.stack)>span{width:2in;flex:none}
/* Índice */
.indice{padding:.6in .6in 0}
.indice h2{font-size:28pt;margin:.06in 0 .3in}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:.28in}
.col h3{font-size:13pt;color:#f2b33d;padding-bottom:.08in;border-bottom:1px solid rgba(242,179,61,.35);margin-bottom:.12in}
.col ol{list-style:none}
.col li{display:flex;gap:.1in;margin:.12in 0;font-size:10pt;line-height:1.3}
.col li i{flex:none;width:.1in;height:.1in;border-radius:50%;margin-top:.05in}
.col li b{font-size:11pt}
.col li span{display:block;color:#9a9daa}
.col li .tag{display:inline-block;margin-top:4px;font-size:8.5pt;padding:1px 8px}
/* Proyecto */
.proy{display:grid;grid-template-columns:1fr 4.7in;gap:.45in;padding:.55in .6in .85in}
.proy::before{content:"";position:absolute;left:0;top:0;bottom:0;width:.09in;background:var(--c)}
.txt{min-height:0;overflow:hidden}
.fit{font-size:14pt;line-height:1.42}
.proy h2{font-size:2.9em;line-height:1.05;margin:.1em 0 .12em;font-weight:700}
.corto{font-size:1.3em;color:#b9bcc8}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin:.6em 0 .2em}
.tag{font-style:normal;font-size:.82em;font-weight:600;padding:2px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.22);color:#d6d8e2}
.tag.prox{color:#f2b33d;border-color:rgba(242,179,61,.55);background:rgba(242,179,61,.1)}
.tag.web{color:#9fc3ff;border-color:rgba(120,160,255,.4)}
.texto{margin-top:.6em;color:#dfe1ea}
.txt h3{font-size:1.15em;margin:.95em 0 .3em}
h4.mod{font-size:.95em;color:#f2b33d;margin:.55em 0 .1em;font-weight:600}
.txt ul{padding-left:1.1em}
.txt li{margin:.18em 0}
.txt li::marker{color:#f2b33d}
.caso{margin-top:.8em;padding:.55em .8em;border-left:3px solid #f2b33d;background:rgba(255,255,255,.04);border-radius:6px}
.caso h3{margin:0 0 .25em}
.caso p{margin:.2em 0;font-size:.95em}
.priv{margin-top:.8em;padding:.45em .75em;border-radius:6px;border:1px solid rgba(63,182,139,.4);background:rgba(63,182,139,.08);font-size:.92em}
.lat{display:flex;flex-direction:column;min-height:0}
.cap{width:100%;max-height:3.9in;object-fit:contain;object-position:top;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#f4f5f8;border-bottom:4px solid var(--c)}
.mock{position:relative;height:2.9in;padding:.16in;display:grid;grid-template-columns:28% 1fr;gap:.1in;background:var(--c);border-radius:10px}
.mock i{display:block;border-radius:5px;background:rgba(255,255,255,.5)}
.mock .lado{background:rgba(255,255,255,.26)}
.mock .area{display:grid;grid-template-rows:.18in 1fr 1fr;gap:.08in}
.mock .area div{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.08in}
.mock span{position:absolute;right:.14in;bottom:.1in;font-size:8.5pt;color:rgba(255,255,255,.85);font-weight:600}
.lat h3{font-size:12pt;margin:.25in 0 .1in}
.chips{display:flex;flex-wrap:wrap;gap:5px}
.chips span{font-size:9pt;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#dfe2f3}
</style></head><body>${portada}${indice}${diapositivas}</body></html>`;
}

(async () => {
  const b = await puppeteer.launch({executablePath: CHROME, headless: 'new', args: ['--allow-file-access-from-files']});
  const p = await b.newPage();
  await p.goto(url('index.html'), {waitUntil: 'domcontentloaded'});
  const datos = await p.evaluate(() => JSON.parse(JSON.stringify({PERFIL, PROYECTOS, CATEGORIAS})));
  const tmp = path.join(__dirname, '_presentacion.html');
  fs.writeFileSync(tmp, html(datos));
  await p.goto(pathToFileURL(tmp).href, {waitUntil: 'networkidle0'});
  await p.evaluateHandle('document.fonts.ready');
  // Si el texto de una diapositiva no cabe, se reduce la letra hasta que quepa
  const ajustes = await p.evaluate(() => [...document.querySelectorAll('.txt')].map(t => {
    const f = t.querySelector('.fit'); let s = 14;
    while (f.scrollHeight > t.clientHeight && s > 7) { s -= .25; f.style.fontSize = s + 'pt'; }
    return s;
  }));
  await p.pdf({path: SALIDA, width: '13.333in', height: '7.5in', printBackground: true, preferCSSPageSize: true});
  await b.close();
  if (!process.argv.includes('--html')) fs.unlinkSync(tmp);
  console.log('PDF:', SALIDA, '| diapositivas:', ajustes.length + 2, '| letra mínima usada:', Math.min(...ajustes) + 'pt');
})();
