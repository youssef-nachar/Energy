const form = document.getElementById('contact-form');
const v = id => document.getElementById(id).value.trim();

// Pre-fill the message when arriving from a product "Get a quote" button
const params = new URLSearchParams(location.search);
const product = params.get('product');
if (params.get('list')) {
  const items = List.get();
  if (items.length) document.getElementById('message').value = 'Hello, I would like a quote for:\n' + List.text(items) + '\n';
}
if (product) {
  document.getElementById('message').value = 'Hello, I would like a quote for: ' + product + '.\n';
  document.getElementById('topic').value = /kit/i.test(product) ? 'A complete solar kit' : document.getElementById('topic').value;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  let bad = false;
  ['name', 'phone', 'message'].forEach(id => {
    const el = document.getElementById(id);
    const empty = !el.value.trim();
    el.style.borderColor = empty ? '#D93025' : '';
    if (empty) bad = true;
  });
  if (bad) return document.querySelector('#contact-form [style*="D93025"]').focus();
  const body = `Name: ${v('name')}\nPhone: ${v('phone')}\nEmail: ${v('email')}\nAddress: ${v('city')}\nInterested in: ${v('topic')}\n\n${v('message')}`;
  document.getElementById('ok').style.display = 'block';
  location.href = 'mailto:' + SHOP.email + '?subject=' + encodeURIComponent('Website enquiry from ' + v('name')) + '&body=' + encodeURIComponent(body);
});
