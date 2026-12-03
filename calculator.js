// Animated stat counters
document.querySelectorAll('.stat b').forEach(el => {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = target.toLocaleString() + suffix; return; }
  let n = 0;
  const step = () => {
    n = Math.min(target, n + Math.ceil(target / 60));
    el.textContent = n.toLocaleString() + suffix;
    if (n < target) requestAnimationFrame(step);
  };
  step();
});

// Solar calculator (method adapted from the diploma report)
const PR = 0.97 * 0.95 * 0.94 * 0.97 * 0.98; // system correction factors, about 0.82
const PANEL_W = 370, PANEL_AREA = 1.852;     // 370 W module, 1.852 m2
const FUEL_KG_PER_KWH = 0.199, CO2_PER_KG_FUEL = 3.15;
const $ = id => document.getElementById(id);
const fmt = (n, d = 0) => n.toLocaleString(undefined, { maximumFractionDigits: d });

function calc() {
  const kwp = +$('kwp').value, ghi = +$('ghi').value;
  const price = +$('price').value, cost = Math.max(0, +$('cost').value || 0);
  $('kwpOut').textContent = kwp;
  const kwh = kwp * ghi * PR;
  const panels = Math.ceil(kwp * 1000 / PANEL_W);
  const save = kwh * price;
  const fuel = kwh * FUEL_KG_PER_KWH;
  $('rKwh').textContent = fmt(kwh);
  $('rPanels').textContent = fmt(panels);
  $('rArea').textContent = '≈ ' + fmt(panels * PANEL_AREA) + ' m² of roof';
  $('rSave').textContent = '$' + fmt(save);
  $('rPay').textContent = save > 0 ? fmt(cost * kwp / save, 1) : '-';
  $('rFuel').textContent = fmt(fuel);
  $('rCo2').textContent = fmt(fuel * CO2_PER_KG_FUEL / 1000, 1);
}
['kwp', 'ghi', 'price', 'cost'].forEach(id => $(id).addEventListener('input', calc));
calc();
