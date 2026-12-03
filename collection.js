const chips = document.querySelectorAll('.chip');
const sections = document.querySelectorAll('.cat');
const input = document.getElementById('q');
const empty = document.getElementById('empty');
const sortSel = document.getElementById('sort');
let filter = 'all';

// remember original order for "Featured"
document.querySelectorAll('.product').forEach((p, i) => p.dataset.i = i);
const title = p => p.querySelector('h3').textContent;

function apply() {
  const q = input.value.trim().toLowerCase();
  let total = 0;
  sections.forEach(sec => {
    const grid = sec.querySelector('.products');
    const items = [...grid.children];
    items.sort((a, b) => sortSel.value === 'az' ? title(a).localeCompare(title(b))
      : sortSel.value === 'za' ? title(b).localeCompare(title(a)) : a.dataset.i - b.dataset.i);
    items.forEach(p => grid.appendChild(p));
    let shown = 0;
    items.forEach(p => {
      const ok = (filter === 'all' || p.dataset.cat === filter) && (!q || p.dataset.name.includes(q));
      p.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    sec.style.display = shown ? '' : 'none';
    sec.querySelector('.count').textContent = shown + (shown === 1 ? ' product' : ' products');
    total += shown;
  });
  empty.style.display = total ? 'none' : 'block';
  document.querySelectorAll('.g-item').forEach(g => g.style.display = (filter === 'all' || g.dataset.cat === filter) ? '' : 'none');
}
chips.forEach(c => c.addEventListener('click', () => {
  chips.forEach(x => x.classList.toggle('on', x === c));
  filter = c.dataset.filter;
  apply();
  if (filter !== 'all') document.getElementById(filter).scrollIntoView({ behavior: 'smooth' });
}));
input.addEventListener('input', apply);
sortSel.addEventListener('change', apply);
apply();

// ===== Details modal =====
const modal = $('modal');
let current = null;
function openModal(card) {
  const name = card.querySelector('h3').textContent;
  current = name;
  const real = card.querySelector('.pimg');
  $('m-pic').innerHTML = real ? `<img src="${real.src}" alt="${name}" style="width:100%;height:100%;object-fit:cover">` : `<svg viewBox="0 0 100 100"><use href="#i-${card.dataset.icon}"/></svg>`;
  $('m-pic').className = 'modal-pic' + (card.classList.contains('alt') ? ' alt' : '');
  $('m-cat').textContent = card.querySelector('.brand-l').textContent;
  $('m-title').textContent = name;
  $('m-desc').textContent = card.querySelector('.info p').textContent;
  $('m-specs').innerHTML = card.querySelector('.specs').innerHTML;
  modal.classList.add('open'); scrim.classList.add('on'); modal.setAttribute('aria-hidden', 'false');
  $('modal-x').focus();
}
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); if (!drawer.classList.contains('open')) scrim.classList.remove('on'); }
document.querySelectorAll('[data-details]').forEach(b => b.addEventListener('click', () => openModal(b.closest('.product'))));
document.querySelectorAll('.product .pic').forEach(p => p.addEventListener('click', () => openModal(p.closest('.product'))));
$('modal-x').onclick = closeModal;
$('m-add').onclick = () => { add(current); closeModal(); openDrawer(true); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); openDrawer(false); } });

// ===== Gallery lightbox =====
const lb = $('lightbox');
document.querySelectorAll('.g-item').forEach(g => g.addEventListener('click', () => {
  $('lb-img').src = g.dataset.full; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
}));
const closeLb = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
lb.addEventListener('click', closeLb);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
