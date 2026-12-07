'use strict';
// Pagina /herramientas/calculadora-peso-lamina/ : calculadora gratuita (assets/calculadora-peso.js) + explicacion + tablas.
const {btn,faq,section}=require('./components');
const {tablaPeso,tablaFija}=require('./sistema-profundo');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const ruta='/herramientas/calculadora-peso-lamina/';
const titulo='Calculadora de peso de lámina de acero, inoxidable y aluminio';
const descripcion='Calcula gratis el peso de una lámina de acero, inoxidable, aluminio, bronce o cobre con sus medidas y su espesor o calibre. Incluye la fórmula y una tabla de calibres.';

const ESPESORES=[['0.7','Calibre 22 · 0,7 mm'],['0.9','Calibre 20 · 0,9 mm'],['1.2','Calibre 18 · 1,2 mm'],['1.5','Calibre 16 · 1,5 mm'],['2','Calibre 14 · 2 mm'],['2.5','Calibre 12 · 2,5 mm'],['3','Calibre 11 (1/8") · 3 mm'],['3.42','Calibre 10 · 3,42 mm'],['4.5','3/16" · 4,5 mm'],['6','1/4" · 6 mm'],['8','5/16" · 8 mm'],['9','3/8" · 9 mm'],['12','1/2" · 12 mm'],['15','5/8" · 15 mm'],['19','3/4" · 19 mm'],['25','1" · 25 mm']];
const CONSTANTES=[['Acero al carbono','7,85'],['Acero inoxidable','7,93'],['Aluminio','2,70'],['Bronce','8,73'],['Cobre','8,96']];

const FAQ=[
 ['¿Por qué el peso real de mi lámina puede ser distinto?','El resultado es teórico. El espesor real tiene tolerancias, cambia entre fabricantes y puede incluir recubrimientos. Para facturar o transportar, confirma con una báscula.'],
 ['¿Sirve para tubos, perfiles o varillas?','No. Esta calculadora es para láminas y planchas rectangulares. Los tubos, perfiles y varillas usan otras fórmulas.'],
 ['¿Qué calibre corresponde a cada espesor?','Depende de la tabla del fabricante. Aquí usamos la tabla de un taller de corte colombiano; confírmala con tu proveedor antes de comprar o cotizar.'],
 ['¿Y si la pieza no es rectangular?','Calcula el rectángulo que la contiene: así obtienes el peso de la lámina de partida. El peso de lo que sobra depende de cómo se acomoden las piezas.'],
 ['¿La calculadora guarda lo que escribo?','No. El cálculo se hace en tu navegador. No enviamos ni guardamos nada de lo que escribes.']
];

function render({hero,PROF}){
 const campo=(id,label,input)=>`<div class="field"><label for="${id}">${label}</label>${input}</div>`;
 const form=`<form class="contact-form" id="calc-form" novalidate aria-label="Calculadora de peso de lámina"><div class="field-grid">${campo('calc-material','Material',`<select id="calc-material"><option value="acero">Acero al carbono (7,85)</option><option value="inox">Acero inoxidable (7,93)</option><option value="aluminio">Aluminio (2,70)</option><option value="bronce">Bronce (8,73)</option><option value="cobre">Cobre (8,96)</option></select>`)}${campo('calc-unidad','Unidad de las medidas',`<select id="calc-unidad"><option value="cm" selected>Centímetros (cm)</option><option value="mm">Milímetros (mm)</option><option value="m">Metros (m)</option></select>`)}</div><div class="field-grid">${campo('calc-ancho','Ancho',`<input id="calc-ancho" inputmode="decimal" autocomplete="off" value="122">`)}${campo('calc-largo','Largo',`<input id="calc-largo" inputmode="decimal" autocomplete="off" value="244">`)}</div><div class="field-grid">${campo('calc-espesor','Espesor o calibre',`<select id="calc-espesor">${ESPESORES.map(([v,t])=>`<option value="${v}"${v==='3'?' selected':''}>${esc(t)}</option>`).join('')}<option value="otro">Otro espesor (en mm)</option></select>`)}${campo('calc-cantidad','Cantidad de láminas',`<input id="calc-cantidad" inputmode="numeric" autocomplete="off" value="1">`)}</div><div class="field" id="calc-mm-campo" hidden><label for="calc-mm">Espesor en milímetros</label><input id="calc-mm" inputmode="decimal" autocomplete="off" placeholder="Por ejemplo: 2,5"></div></form>`;
 const resultado=`<div class="contact-form" style="display:grid;gap:14px;align-content:start"><h2 style="font-size:22px;margin:0">Resultado</h2><div id="calc-resultado" role="status" aria-live="polite"><p>Activa JavaScript para usar la calculadora, o usa la fórmula y la tabla de más abajo.</p></div></div>`;
 const estilos=`<style>.calc-dato{padding:14px 0;border-bottom:1px solid #e6e6ef}.calc-dato span{display:block;font-size:14px;color:#4b4b5a}.calc-dato strong{display:block;font-size:26px;letter-spacing:-.02em}.calc-dato small{color:#4b4b5a}.calc-principal strong{font-size:38px;color:#4C168E}.calc-cuenta{font-size:14px;color:#4b4b5a;margin:14px 0 0}.calc-error{color:#9b1c1c;font-weight:600;margin:0}</style>`;
 const calc=section(`${estilos}<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;align-items:start">${form}${resultado}</div><script src="/assets/calculadora-peso.js" defer></script>`);
 const como=section(`<span class="eyebrow">La fórmula</span><h2>Cómo se calcula el peso de una lámina</h2><p style="margin-top:20px;max-width:760px">Peso (kg) = ancho (m) × largo (m) × espesor (mm) × constante del material. La constante es lo que pesa, en kilos, un metro cuadrado de un milímetro de espesor.</p><p style="max-width:760px"><strong>Ejemplo:</strong> una lámina de acero de 1,22 × 2,44 m y 3 mm de espesor pesa 1,22 × 2,44 × 3 × 7,85 = <strong>70,10 kg</strong>.</p>${tablaFija({cabecera:['Material','Constante (kg por m² y mm)'],filas:CONSTANTES})}`,'white');
 const tabla=section(`<span class="eyebrow">Referencia rápida</span><h2>Peso de una lámina de 4 × 8 pies por espesor</h2>${tablaPeso(PROF['para-corte-laser'].referencia.tabla)}<p style="font-size:13px;max-width:760px">${esc(PROF['para-corte-laser'].referencia.nota)}</p>`);
 const preguntas=section(`<span class="eyebrow">Preguntas frecuentes</span><h2>Lo que suelen preguntar</h2>${faq(FAQ.map(([q,a])=>[esc(q),esc(a)]))}`,'white');
 const cierre=section(`<span class="eyebrow">De la calculadora al sistema</span><h2>¿Haces esta cuenta todos los días?</h2><p style="margin-top:20px;max-width:760px">En un taller, el peso es solo un dato más: de ahí salen el costo, el inventario y el precio. Nuestros sistemas hacen esta misma cuenta por ti, con los materiales y los espesores de tu taller, y la conectan con cotizaciones, inventario y cartera.</p><div class="actions">${btn('Ver el sistema para corte láser','/sistemas/para-corte-laser/')}${btn('Pedir una demostración','/contacto/','outline')}</div>`);
 return hero('Herramienta gratuita','Calculadora de peso de lámina','Escribe las medidas, elige el material y el espesor o el calibre, y obtén el peso de una lámina o de todo tu pedido. Sin registro y sin costo.',ruta,'Calculadora de peso de lámina')+calc+como+tabla+preguntas+cierre;
}
module.exports={ruta,titulo,descripcion,render};
