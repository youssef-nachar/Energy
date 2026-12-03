(function () {
  const $s = id => document.getElementById(id);
  const track = $s('looks');
  const cards = [...track.querySelectorAll('.look')];
  const chips = document.querySelectorAll('[data-use]');
  let use = 'all';

  // ---- filter ----
  function filter(u) {
    use = u;
    chips.forEach(c => c.classList.toggle('on', c.dataset.use === u));
    let n = 0;
    cards.forEach(c => { const ok = u === 'all' || c.dataset.uses.split(' ').includes(u); c.style.display = ok ? '' : 'none'; if (ok) n++; });
    $s('lk-empty').style.display = n ? 'none' : 'block';
    track.scrollTo({ left: 0, behavior: 'smooth' });
  }
  chips.forEach(c => c.addEventListener('click', () => filter(c.dataset.use)));

  // ---- profile ----
  const p = Profile.get();
  const line = $s('profile-line');
  function showProfileLine() {
    const cur = Profile.get();
    line.innerHTML = cur
      ? `Picked first for: <b>${PROFILES[cur]}</b>. <button class="link-btn" id="pf-change" type="button">Change</button>`
      : 'Tell us what you are powering and we filter for you. <button class="link-btn" id="pf-change" type="button">Choose</button>';
    $s('pf-change').onclick = () => { Profile.set(''); try { sessionStorage.removeItem('pfAsked'); } catch (e) {} askProfile(); document.querySelector('.profile-modal').addEventListener('click', () => setTimeout(() => location.reload(), 50)); };
  }
  showProfileLine();
  if (p) filter(p);

  // ---- carousel arrows ----
  const step = () => (cards.find(c => c.style.display !== 'none') || cards[0]).offsetWidth + 20;
  $s('lk-prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
  $s('lk-next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });

  // ---- add all / explore ----
  const items = c => JSON.parse(c.dataset.items);
  function addAll(c) { items(c).forEach(([n, q]) => add(n, q)); openDrawer(true); }
  const modal = $s('sys-modal'); let cur = null;
  function closeSys() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); if (!drawer.classList.contains('open')) scrim.classList.remove('on'); }
  function explore(c) {
    cur = c;
    $s('s-tag').textContent = c.querySelector('small').textContent;
    $s('s-title').textContent = c.dataset.name;
    $s('s-desc').textContent = c.querySelector('p').textContent;
    $s('s-items').innerHTML = items(c).map(([n, q]) => `<li><span>${n}</span><b>x ${q}</b></li>`).join('');
    modal.classList.add('open'); scrim.classList.add('on'); modal.setAttribute('aria-hidden', 'false');
    $s('s-x').focus();
  }
  cards.forEach(c => {
    c.querySelector('[data-explore]').onclick = () => explore(c);
    c.querySelector('[data-addall]').onclick = () => addAll(c);
    c.querySelector('.look-pic').onclick = () => explore(c);
  });
  $s('s-x').onclick = closeSys;
  scrim.addEventListener('click', closeSys);
  $s('s-add').onclick = () => { addAll(cur); closeSys(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSys(); });

  // ---- Ask AlZohbie (rule-based suggestion from the text) ----
  const out = $s('ask-out');
  const KW_PER_USD = 1 / 38; // about $38 of generator/EDL spend per kWp per month at ~$0.30/kWh and 4.3 kWh/kWp/day
  function suggest(text) {
    const t = text.toLowerCase();
    const m = t.match(/\$\s*(\d{2,5})|(\d{2,5})\s*(\$|usd|dollar)/);
    const spend = m ? +(m[1] || m[2]) : 0;
    let id, why;
    if (/farm|pump|irrigat|greenhouse|cold room|workshop/.test(t)) { id = 2; why = 'You mentioned farm or pump loads, which run well in daytime.'; }
    else if (/shop|office|store|business|clinic|restaurant|factory/.test(t)) { id = 3; why = 'Business loads are mostly in daytime, so a grid-tied system pays back fastest.'; }
    else if (/cabin|chalet|off.?grid|no grid|remote/.test(t)) { id = 4; why = 'With no grid, you need panels, a controller and a battery bank.'; }
    else if (/camera|alarm|secur|cctv|theft|gate/.test(t) && !/generator|bill|\$/.test(t)) { id = /yard|street|road|light/.test(t) ? 6 : 5; why = 'Security gear that keeps working when the grid is off.'; }
    else if (/already have|existing|add (a )?batter|storage only|retrofit/.test(t)) { id = 7; why = 'You already have panels, so storage is the missing piece.'; }
    else if (spend) {
      const kw = spend * KW_PER_USD;
      const homes = cards.filter(c => /home|villa/.test(c.dataset.uses) && +c.dataset.kw > 0);
      id = +homes.reduce((a, b) => Math.abs(+b.dataset.kw - kw) < Math.abs(+a.dataset.kw - kw) ? b : a).dataset.id;
      why = `About $${spend} a month points to roughly ${kw.toFixed(1)} kWp of solar for a typical home.`;
    } else if (/home|house|apartment|villa|outage|generator|ac|air/.test(t)) { id = /villa|big|air|ac\b/.test(t) ? 1 : 0; why = 'A hybrid system keeps essentials running through outages.'; }
    else { out.innerHTML = '<p>We need a little more detail. Tell us what you want to power or roughly what you pay each month, for example "$150 a month".</p>'; return; }
    const c = cards[id];
    out.innerHTML = `<small>Closest match</small><h3>${c.dataset.name}</h3><p>${why}</p>
      <ul class="s-items">${items(c).slice(0, 5).map(([n, q]) => `<li><span>${n}</span><b>x ${q}</b></li>`).join('')}</ul>
      <div class="acts"><button class="btn btn-sun btn-sm" id="o-add" type="button"><i class="bx bx-plus"></i>Add all to list</button><button class="btn btn-line btn-sm" id="o-see" type="button">See it above</button></div>
      <p class="muted" style="font-size:.8rem">This is a first estimate from what you wrote. We confirm the size after a short call or site visit.</p>`;
    $s('o-add').onclick = () => addAll(c);
    $s('o-see').onclick = () => { filter('all'); setTimeout(() => { c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'center' }); c.classList.add('flash'); setTimeout(() => c.classList.remove('flash'), 1800); }, 150); };
  }
  $s('ask-form').addEventListener('submit', e => { e.preventDefault(); const v = $s('ask-in').value.trim(); if (v) suggest(v); });
  document.querySelectorAll('[data-eg]').forEach(b => b.onclick = () => { $s('ask-in').value = b.dataset.eg; suggest(b.dataset.eg); });
})();
