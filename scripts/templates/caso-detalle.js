'use strict';
// Pagina de detalle de un caso (/casos/<slug>/). El contenido sale de content/casos-detalle.json.
// Reutiliza las clases de interiors.css para que se vea igual que el resto del sitio.
const {btn,faq}=require('./components');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const section=(k,h,body,kind='')=>`<section class="inter-section ${kind}"><div class="wrap"><span class="eyebrow">${k}</span><h2>${h}</h2>${body}</div></section>`;

function render(c,todos){
 const i=c.imagen;
 const hero=`<section class="inter-hero"><div class="wrap"><a class="inter-back" href="/casos/">Casos / ${esc(c.cliente)}</a><span class="eyebrow">${esc(c.kicker)}</span><h1>${esc(c.h1)}</h1><p>${esc(c.resumen)}</p><div class="actions">${btn('Solicitar una solución parecida')}${btn('Ver todos los casos','/casos/','outline')}</div></div></section>`;
 const gancho=section('El punto de partida','Una escena del día a día',`<div class="inter-split"><aside class="inter-quote"><p>${esc(c.gancho)}</p></aside><div><h3>El reto</h3><ul>${c.reto.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`);
 const construimos=section('Qué construimos','Un sistema hecho para esta operación',`<div class="inter-case-story">${c.construimos.map(([h,p])=>`<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>${c.base?`<p class="inter-resource-note">${esc(c.base)}</p>`:''}`,'inter-lavender');
 const figura=`<section class="inter-section"><div class="wrap"><span class="eyebrow">Así se ve</span><h2>La pantalla, con datos de demostración</h2><div class="inter-gallery"><figure><a href="${esc(i.src)}" target="_blank" rel="noopener" aria-label="Ampliar captura del sistema de ${esc(c.cliente)}"><span class="inter-capture-window"><img src="${esc(i.src)}" width="${i.width}" height="${i.height}" alt="${esc(i.alt)}" loading="lazy"></span><span>Ampliar captura ↗</span></a><figcaption>${esc(i.caption)}</figcaption></figure></div></div></section>`;
 const dia=section('Un día con el sistema','Cómo se usa',`<p>${esc(c.dia)}</p>`);
 const preguntas=section('Preguntas frecuentes','Lo que suelen preguntar los dueños',faq(c.faq.map(([q,a])=>[esc(q),esc(a)])));
 const otros=todos.filter(x=>x.slug!==c.slug);
 const relacionados=section('Más casos','Otros sistemas que construimos',`<div class="inter-related">${otros.map(o=>`<a href="/casos/${o.slug}/"><span>${esc(o.kicker)}</span><h3>${esc(o.cliente)}</h3><p>${esc(o.resumen)}</p><strong>Leer el caso →</strong></a>`).join('')}</div><p><a class="text-link" href="${esc(c.sector[0])}">${esc(c.sector[1])} →</a></p>`,'inter-lavender');
 const cierre=section('Conversemos sobre tu operación','¿Tu empresa enfrenta un problema parecido?',`<div class="inter-closing"><p>Cuéntanos cómo trabajas hoy. Revisamos el proceso y qué solución tiene sentido construir. La conversación y la propuesta no tienen costo.</p>${btn('Solicitar diagnóstico')}</div>`,'inter-lavender');
 return `<div class="interior-page">${hero}${gancho}${construimos}${figura}${dia}${preguntas}${relacionados}${cierre}</div>`;
}
module.exports={render};
