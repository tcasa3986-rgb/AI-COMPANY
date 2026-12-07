/* Calculadora de peso de lámina. Todo ocurre en el navegador: no se envía ni se guarda nada.
   Peso (kg) = ancho (m) × largo (m) × espesor (mm) × constante del material (kg por m² y mm). */
(function (root) {
  'use strict';
  var MATERIALES = { acero: 7.85, inox: 7.93, aluminio: 2.70, bronce: 8.73, cobre: 8.96 };
  var UNIDAD = { mm: 0.001, cm: 0.01, m: 1 };

  // Acepta "122", "1,22" y "1.234,5"
  function num(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).trim().replace(/\s/g, '');
    if (s === '') return NaN;
    if (s.indexOf(',') > -1 && s.indexOf('.') > -1) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(',', '.');
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function calcular(o) {
    var k = MATERIALES[o.material], f = UNIDAD[o.unidad];
    var ancho = num(o.ancho), largo = num(o.largo), esp = num(o.espesor);
    var cant = (o.cantidad === '' || o.cantidad === null || o.cantidad === undefined) ? 1 : num(o.cantidad);
    if (!k || !f) return { error: 'Elige el material y la unidad de medida.' };
    if (!(ancho > 0) || !(largo > 0)) return { error: 'Escribe el ancho y el largo con números mayores que cero.' };
    if (!(esp > 0)) return { error: 'Elige el espesor o escribe los milímetros.' };
    if (!(cant >= 1) || Math.floor(cant) !== cant) return { error: 'La cantidad debe ser un número entero, de 1 en adelante.' };
    var anchoM = ancho * f, largoM = largo * f, area = anchoM * largoM, unit = area * esp * k;
    return { anchoM: anchoM, largoM: largoM, espesor: esp, constante: k, areaM2: area, pesoUnidad: unit, pesoTotal: unit * cant, cantidad: cant };
  }

  root.PesoLamina = { calcular: calcular, num: num, MATERIALES: MATERIALES };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.PesoLamina;

  if (typeof document === 'undefined') return;
  var fmt = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var fm3 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 3 });
  function $(id) { return document.getElementById(id); }

  function iniciar() {
    var form = $('calc-form');
    if (!form) return;
    var out = $('calc-resultado'), campoMm = $('calc-mm-campo'), sel = $('calc-espesor');
    function leer() {
      var esp = sel.value === 'otro' ? $('calc-mm').value : sel.value;
      return { material: $('calc-material').value, unidad: $('calc-unidad').value, ancho: $('calc-ancho').value, largo: $('calc-largo').value, espesor: esp, cantidad: $('calc-cantidad').value };
    }
    function pintar() {
      campoMm.hidden = sel.value !== 'otro';
      var r = calcular(leer());
      if (r.error) { out.innerHTML = '<p class="calc-error">' + r.error + '</p>'; return; }
      var cuenta = fm3.format(r.anchoM) + ' × ' + fm3.format(r.largoM) + ' × ' + fm3.format(r.espesor) + ' × ' + String(r.constante).replace('.', ',') + ' = ' + fmt.format(r.pesoUnidad) + ' kg';
      var total = r.cantidad > 1
        ? '<div class="calc-dato"><span>Peso total de ' + r.cantidad + ' láminas</span><strong>' + fmt.format(r.pesoTotal) + ' kg</strong>' + (r.pesoTotal >= 1000 ? '<small>' + fm3.format(r.pesoTotal / 1000) + ' toneladas</small>' : '') + '</div>'
        : '';
      out.innerHTML = '<div class="calc-dato calc-principal"><span>Peso de cada lámina</span><strong>' + fmt.format(r.pesoUnidad) + ' kg</strong></div>' + total +
        '<div class="calc-dato"><span>Área de cada lámina</span><strong>' + fmt.format(r.areaM2) + ' m²</strong></div>' +
        '<p class="calc-cuenta">La cuenta: ' + cuenta + '</p>';
    }
    form.addEventListener('input', pintar);
    form.addEventListener('change', pintar);
    form.addEventListener('submit', function (e) { e.preventDefault(); pintar(); });
    pintar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof window !== 'undefined' ? window : globalThis);
