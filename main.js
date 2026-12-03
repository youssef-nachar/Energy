// ===== Shop settings: edit these two lines =====
const SHOP = { wa: '96170328113', email: 'info@alzohbie.com' };

// WhatsApp floating button
const waBtn = document.getElementById('wa-float');
if (waBtn) waBtn.href = 'https://wa.me/' + SHOP.wa + '?text=' + encodeURIComponent('Hello AlZohbie, I have a question.');

// Mobile menu
const menuBtn = document.getElementById('menu-icon');
const navList = document.getElementById('navlist');
menuBtn.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.firstElementChild.className = 'bx ' + (open ? 'bx-x' : 'bx-menu');
});

// Quote list storage (shared by Collection and Contact)
const List = {
  get() { try { return JSON.parse(localStorage.getItem('quoteList')) || []; } catch (e) { return []; } },
  set(a) { try { localStorage.setItem('quoteList', JSON.stringify(a)); } catch (e) {} },
  text(items) { return items.map(i => `- ${i.name} x ${i.qty}`).join('\n'); }
};

// ===== Loading screen =====
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const first = !sessionStorage.getItem('seen');           // full intro on first visit only
  const minTime = first ? 1900 : 350;
  const start = performance.now();
  const hide = () => {
    loader.classList.add('hide');
    document.dispatchEvent(new Event('loader:done'));
    document.body.style.overflow = '';
    setTimeout(() => loader.remove(), 700);
    try { sessionStorage.setItem('seen', '1'); } catch (e) {}
  };
  document.body.style.overflow = 'hidden';
  const done = () => setTimeout(hide, Math.max(0, minTime - (performance.now() - start)));
  document.readyState === 'complete' ? done() : window.addEventListener('load', done);
  setTimeout(hide, 6000);                                   // safety net
})();

// ===== "What are you powering?" (asked once, remembered) =====
const PROFILES = { home: 'My home', villa: 'Villa or farm', business: 'Shop or business', offgrid: 'Off-grid site' };
const Profile = {
  get() { try { return localStorage.getItem('profile'); } catch (e) { return null; } },
  set(v) { try { v ? localStorage.setItem('profile', v) : localStorage.removeItem('profile'); } catch (e) {} }
};
function askProfile() {
  const m = document.createElement('div');
  m.className = 'profile-modal';
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pf-t');
  m.innerHTML = `<div class="pf-box"><h2 id="pf-t">What are you powering?</h2><p>We will show the systems that fit you first. You can change this any time.</p>
  <div class="pf-opts">${Object.entries(PROFILES).map(([k, v]) => `<button type="button" data-p="${k}">${v}</button>`).join('')}</div>
  <button class="link-btn" type="button" data-p="">Skip for now</button></div>`;
  document.body.appendChild(m);
  m.querySelector('button').focus();
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    if (b.dataset.p) { Profile.set(b.dataset.p); location.href = 'systems.html'; }
    try { sessionStorage.setItem('pfAsked', '1'); } catch (e) {}
    m.remove();
  });
}
if (document.body.querySelector('.hero') && !Profile.get() && !sessionStorage.getItem('pfAsked')) {
  document.addEventListener('loader:done', () => setTimeout(askProfile, 500), { once: true });
}
