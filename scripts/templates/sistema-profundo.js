'use strict';
// Bloques de profundidad de las paginas de sector (/sistemas/<sector>/): preguntas del dia a dia,
// una referencia util (cuenta o ejemplo) y preguntas frecuentes. Datos en content/sistemas-profundo.json.
const {faq}=require('./components');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sec=(inner,kind='')=>`<section class="section ${kind}"><div class="wrap">${inner}</div></section>`;
const num=n=>n.toLocaleString('es-CO',{minimumFractionDigits:2,maximumFractionDigits:2});
const TD='style="padding:12px 14px;border-bottom:1px solid #e6e6ef;text-align:left;vertical-align:top"',TDR='style="padding:12px 14px;border-bottom:1px solid #e6e6ef;text-align:right;white-space:nowrap"';
const TH='style="padding:12px 14px;border-bottom:2px solid #7024C4;text-align:left;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#4C168E"';
const THR=TH.replace('text-align:left','text-align:right');
const wrapTabla=h=>`<div style="overflow-x:auto;margin:24px 0;border:1px solid #e6e6ef;border-radius:14px;background:#fff"><table style="width:100%;border-collapse:collapse;font-size:15px">${h}</table></div>`;

function tablaPeso(t){
 const m2=t.ancho*t.alto;
 return wrapTabla(`<caption style="text-align:left;padding:14px;font-weight:600">${esc(t.titulo)}</caption><thead><tr><th ${TH}>Espesor</th><th ${THR}>Milímetros</th><th ${THR}>Peso de la lámina</th></tr></thead><tbody>${t.filas.map(([n,mm])=>`<tr><td ${TD}>${esc(n)}</td><td ${TDR}>${mm.toLocaleString('es-CO')} mm</td><td ${TDR}><strong>${num(m2*mm*t.k)} kg</strong></td></tr>`).join('')}</tbody>`);
}
function tablaFija(t){
 return wrapTabla(`<thead><tr>${t.cabecera.map((c,i)=>`<th ${i?THR:TH}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.filas.map((f,ri)=>`<tr${(t.resaltar||[]).includes(ri)?' style="background:#f3ecfc;font-weight:700"':''}>${f.map((c,i)=>`<td ${i?TDR:TD}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>`);
}

function render(d,casos){
 if(!d)return '';
 const escenas=sec(`<span class="eyebrow">${esc(d.kicker)}</span><h2>${esc(d.titulo)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;margin-top:32px">${d.escenas.map(([q,a])=>`<div style="padding:26px;border:1px solid #e6e6ef;border-radius:18px;background:#fff"><h3 style="font-size:19px;margin:0 0 10px">${esc(q)}</h3><p style="margin:0">${esc(a)}</p></div>`).join('')}</div>`,'white');
 let ref='';
 if(d.referencia){const r=d.referencia;ref=sec(`<span class="eyebrow">${esc(r.kicker)}</span><h2>${esc(r.titulo)}</h2><p style="margin-top:20px;max-width:760px">${esc(r.intro)}</p>${r.tabla?tablaPeso(r.tabla):''}${r.tablaFija?tablaFija(r.tablaFija):''}<p style="font-size:13px;max-width:760px">${esc(r.nota)}</p>${r.enlace?`<p><a class="text-link" href="${esc(r.enlace[1])}">${esc(r.enlace[0])}</a></p>`:''}`);}
 const lista=(d.casos||[]).map(s=>casos.find(c=>c.slug===s)).filter(Boolean);
 const cas=lista.length?sec(`<span class="eyebrow">Casos de este sector</span><h2>Así quedó en una operación real</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;margin-top:28px">${lista.map(c=>`<a href="/casos/${c.slug}/" style="display:block;padding:26px;border:1px solid #e6e6ef;border-radius:18px;background:#fff;text-decoration:none;color:inherit"><span class="eyebrow">${esc(c.kicker)}</span><h3 style="margin:8px 0 10px">${esc(c.cliente)}</h3><p style="margin:0 0 12px">${esc(c.resumen)}</p><strong style="color:#4C168E">Leer el caso completo →</strong></a>`).join('')}</div>`,'white'):'';
 const pre=sec(`<span class="eyebrow">Preguntas frecuentes</span><h2>Lo que suelen preguntar los dueños</h2>${faq(d.faq.map(([q,a])=>[esc(q),esc(a)]))}`);
 return escenas+ref+cas+pre;
}
module.exports={render,tablaPeso,tablaFija};
