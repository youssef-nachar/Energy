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
