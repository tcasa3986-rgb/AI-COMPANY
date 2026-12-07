'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {calcular,num}=require('../../assets/calculadora-peso.js');
const redondo=(n,d=2)=>Number(n.toFixed(d));

test('lámina de acero 122 × 244 cm de 3 mm pesa 70,10 kg (coincide con el sistema)',()=>{
 const r=calcular({material:'acero',unidad:'cm',ancho:'122',largo:'244',espesor:'3',cantidad:'1'});
 assert.equal(redondo(r.pesoUnidad),70.10);assert.equal(redondo(r.areaM2,4),2.9768);
});
test('constantes por material con 1 m × 1 m × 1 mm',()=>{
 for(const [m,k] of Object.entries({acero:7.85,inox:7.93,aluminio:2.70,bronce:8.73,cobre:8.96}))
  assert.equal(redondo(calcular({material:m,unidad:'m',ancho:'1',largo:'1',espesor:'1',cantidad:'1'}).pesoUnidad),k,m);
});
test('acepta coma decimal, punto decimal y separador de miles',()=>{
 assert.equal(num('1,22'),1.22);assert.equal(num('1.22'),1.22);assert.equal(num('1.234,5'),1234.5);assert.ok(Number.isNaN(num('abc')));assert.ok(Number.isNaN(num('')));
 assert.equal(redondo(calcular({material:'acero',unidad:'m',ancho:'1,22',largo:'2,44',espesor:'3',cantidad:'1'}).pesoUnidad),70.10);
});
test('unidades: mm, cm y m dan el mismo resultado',()=>{
 const a=calcular({material:'acero',unidad:'mm',ancho:'1220',largo:'2440',espesor:'3'}).pesoUnidad,b=calcular({material:'acero',unidad:'cm',ancho:'122',largo:'244',espesor:'3'}).pesoUnidad,c=calcular({material:'acero',unidad:'m',ancho:'1.22',largo:'2.44',espesor:'3'}).pesoUnidad;
 assert.equal(redondo(a),redondo(b));assert.equal(redondo(b),redondo(c));
});
test('la cantidad multiplica el peso total y por defecto es 1',()=>{
 const r=calcular({material:'acero',unidad:'cm',ancho:'122',largo:'244',espesor:'3',cantidad:'3'});
 assert.equal(redondo(r.pesoTotal),redondo(r.pesoUnidad*3));
 assert.equal(calcular({material:'acero',unidad:'cm',ancho:'10',largo:'10',espesor:'3',cantidad:''}).cantidad,1);
});
test('entradas inválidas devuelven un mensaje y nunca un número',()=>{
 const base={material:'acero',unidad:'cm',ancho:'10',largo:'10',espesor:'3',cantidad:'1'};
 for(const cambio of [{ancho:'0'},{largo:'-5'},{ancho:''},{espesor:''},{espesor:'0'},{cantidad:'1.5'},{cantidad:'0'},{material:'plomo'},{unidad:'pies'}]){
  const r=calcular({...base,...cambio});assert.ok(r.error&&r.pesoUnidad===undefined,JSON.stringify(cambio));
 }
});
test('la página existe, tiene un H1, carga el script y está en el sitemap',()=>{
 const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'herramientas/calculadora-peso-lamina/index.html'),'utf8');
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1);
 assert.ok(html.includes('/assets/calculadora-peso.js'));assert.ok(html.includes('id="calc-resultado"'));
 assert.ok(fs.readFileSync(path.join(root,'sitemap-main.xml'),'utf8').includes('/herramientas/calculadora-peso-lamina/'));
 assert.ok(fs.existsSync(path.join(root,'assets/calculadora-peso.js')));
});
