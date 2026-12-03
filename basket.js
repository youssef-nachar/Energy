// ===== Quote list =====
const $ = id => document.getElementById(id);
const drawer = $('drawer'), scrim = $('scrim');
let list = List.get();

function renderList() {
  List.set(list);
  $('basket-count').textContent = list.reduce((n, i) => n + i.qty, 0);
  $('drawer-empty').style.display = list.length ? 'none' : 'block';
  $('drawer-items').innerHTML = list.map((it, k) => `
    <li><span>${it.name}</span>
    <div class="qty"><button type="button" data-k="${k}" data-d="-1" aria-label="Less">-</button><b>${it.qty}</b><button type="button" data-k="${k}" data-d="1" aria-label="More">+</button></div></li>`).join('');
  const msg = 'Hello AlZohbie, I would like a quote for:\n' + List.text(list);
  $('send-wa').href = 'https://wa.me/' + SHOP.wa + '?text=' + encodeURIComponent(msg);
  document.querySelectorAll('[data-add]').forEach(b => {
    const on = list.some(i => i.name === b.dataset.add);
    b.classList.toggle('added', on);
    b.innerHTML = on ? '<i class="bx bx-check"></i>Added' : '<i class="bx bx-plus"></i>Add to list';
  });
  document.querySelectorAll('.drawer-foot .btn').forEach(a => a.classList.toggle('off', !list.length));
}
function add(name, n = 1) {
  const f = list.find(i => i.name === name);
  f ? f.qty += n : list.push({ name, qty: n });
  renderList();
  $('basket-btn').classList.remove('pop'); void $('basket-btn').offsetWidth; $('basket-btn').classList.add('pop');
}
function openDrawer(o) {
  drawer.classList.toggle('open', o); scrim.classList.toggle('on', o);
  drawer.setAttribute('aria-hidden', !o);
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) return add(a.dataset.add);
  const d = e.target.closest('[data-d]');
  if (d) {
    const it = list[+d.dataset.k]; it.qty += +d.dataset.d;
    if (it.qty < 1) list.splice(+d.dataset.k, 1);
    renderList();
  }
});
$('basket-btn').onclick = () => openDrawer(true);
$('drawer-close').onclick = scrim.onclick = () => { openDrawer(false); if (typeof closeModal === 'function') closeModal(); };
$('clear-list').onclick = () => { list = []; renderList(); };
renderList();

document.addEventListener('keydown', e => { if (e.key === 'Escape') openDrawer(false); });
