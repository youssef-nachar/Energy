// ===== Site settings: fill these in before launch =====
const SITE = { whatsapp: '96176328113', phone: '', address: 'Lebanon' }; // whatsapp: digits only, with country code (e.g. 96171123456)
const wa = t => SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}` : '';
const tgt = SITE.whatsapp ? ' target="_blank" rel="noopener"' : '';

const NAV = [['index.html#home', 'Home'], ['index.html#collection', 'Collection'], ['index.html#calculator', 'Solar Calculator'], ['about.html', 'About'], ['contact.html', 'Contact']];
const BRAND = `<a class="brand" href="index.html"><img src="logo.svg" alt="AlZohbie logo"><b>Al<span>Zohbie</span><small>Solar &amp; Electrical</small></b></a>`;
document.body.insertAdjacentHTML('afterbegin', `<header>${BRAND}<nav id="nav">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav><a class="btn sm" href="${wa('Hello AlZohbie, I would like a quote.') || 'contact.html'}"${tgt}><i class='bx bxl-whatsapp'></i> Get a quote</a><button id="burger" aria-label="Menu"><i class='bx bx-menu'></i></button></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="fgrid"><div>${BRAND}<p style="margin-top:1rem;font-size:.9rem">Solar energy, electrical tools and security for Lebanon.</p></div><div><h5>Explore</h5>${NAV.slice(0, 3).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div><div><h5>Company</h5><a href="about.html">About</a><a href="contact.html">Contact</a></div></div><div class="copy">© ${new Date().getFullYear()} AlZohbie. All rights reserved.</div></footer><a class="wa-float" aria-label="Chat on WhatsApp" href="${wa('Hello AlZohbie, I have a question.') || 'contact.html'}"${tgt}><i class='bx bxl-whatsapp'></i></a>`);

const header = document.querySelector('header'), nav = document.getElementById('nav');
const here = location.pathname.split('/').pop() || 'index.html';
document.getElementById('burger').onclick = () => nav.classList.toggle('open');
nav.onclick = () => nav.classList.remove('open');
function spy() {
    header.classList.toggle('stuck', scrollY > 10);
    let cur = '';
    document.querySelectorAll('section[id]').forEach(s => { if (scrollY + 160 >= s.offsetTop) cur = s.id; });
    nav.querySelectorAll('a').forEach(a => {
        const h = a.getAttribute('href');
        a.classList.toggle('on', h === here || (here === 'index.html' && h.endsWith('#' + cur)));
    });
}
addEventListener('scroll', spy); spy();

// ===== Product collection (edit names, text and specs here) =====
const CATALOG = [
    { id: 'solar', icon: 'bx-sun', title: 'Solar Energy', g: 'linear-gradient(135deg,#ffd54a,#ff9a1f)', intro: 'Panels, inverters and storage to generate and keep your own power.', items: [
        ['bx-sun', 'Monocrystalline Solar Panel', 'High-efficiency module for rooftops and ground arrays.', ['370 W', '72 cells', '25-yr performance']],
        ['bx-chip', 'Grid-Tie Inverter', 'Converts DC to AC for your loads and the grid, with anti-islanding protection.', ['Up to 98% efficient', 'Anti-islanding', 'Wi-Fi monitoring']],
        ['bx-power-off', 'Hybrid Inverter', 'Solar, battery and grid in one unit, with backup during outages.', ['MPPT input', 'Battery ready', 'Backup output']],
        ['bx-battery', 'Lithium Battery (LiFePO4)', 'Safe, long-life storage so you keep power after sunset.', ['5 kWh', 'Built-in BMS', 'Wall mount']],
        ['bx-tachometer', 'MPPT Charge Controller', 'Gets the most energy out of the array in off-grid systems.', ['60 A', '12/24/48 V', 'LCD display']],
        ['bx-grid-alt', 'Roof Mounting Kit', 'Rails, clamps and hooks for tilted or flat roofs.', ['Anodized aluminium', 'Wind rated', 'Tile or metal roof']]] },
    { id: 'electrical', icon: 'bx-bolt-circle', title: 'Electrical Tools', g: 'linear-gradient(135deg,#ffb347,#ff6a3d)', intro: 'Protection, cabling and installation gear for a safe, tidy system.', items: [
        ['bx-bolt-circle', 'DC & AC Circuit Breakers', 'Isolate and protect every string and circuit.', ['DC and AC types', 'Several ratings', 'DIN rail']],
        ['bx-shield-quarter', 'Surge Protection (SPD)', 'Guards inverters and panels against lightning and grid spikes.', ['DC & AC models', 'Status indicator', 'Easy to replace']],
        ['bx-plug', 'Solar DC Cable', 'Double-insulated, UV-resistant cable for outdoor runs.', ['4 mm² & 6 mm²', 'UV resistant', 'Red / black']],
        ['bx-cog', 'Combiner & Distribution Boxes', 'Pre-assembled boxes that gather strings neatly and safely.', ['IP65 enclosure', 'Fuses included', 'Wall mount']],
        ['bx-bulb', 'LED Lighting', 'Low-consumption lamps that stretch every kWh.', ['Warm & cool white', 'Long lifespan', 'Low power']],
        ['bx-wrench', 'Installer Tool Kit', 'Crimpers, strippers, MC4 tools and a multimeter for clean work.', ['MC4 crimper', 'Multimeter', 'Carry case']]] },
    { id: 'security', icon: 'bx-cctv', title: 'Security', g: 'linear-gradient(135deg,#6fb0ff,#1b5fb4)', intro: 'Cameras and alarms you can power from the sun and watch from your phone.', items: [
        ['bx-cctv', 'IP Security Camera', 'Sharp day and night video you can view from anywhere.', ['4 MP', 'Night vision', 'Weatherproof']],
        ['bx-camera', 'Solar-Powered Camera', 'No power outlet needed: its own panel keeps it running.', ['Built-in panel', 'Rechargeable battery', 'Wireless']],
        ['bx-wifi', 'NVR Recording Kit', 'Records and manages several cameras in one place.', ['8 channels', 'Remote viewing', 'Hard-drive bay']],
        ['bx-bell', 'Smart Alarm System', 'Sensors and a loud siren, with alerts sent to your phone.', ['Wireless sensors', 'Siren', 'App alerts']],
        ['bx-fingerprint', 'Fingerprint Door Lock', 'Keyless entry for homes, shops and offices.', ['Fingerprint + code', 'Battery powered', 'Quick enrol']]] }
];
const cat = document.getElementById('catalog');
if (cat) cat.innerHTML = `<div class="catnav">${CATALOG.map(c => `<a href="#${c.id}"><i class='bx ${c.icon}'></i> ${c.title}</a>`).join('')}</div>` +
    CATALOG.map(c => `<div class="cat reveal" id="${c.id}" style="--g:${c.g}"><div class="cat-head"><i class='bx ${c.icon}'></i><div><h3>${c.title}</h3><p>${c.intro}</p></div><em>${c.items.length} products</em></div><div class="grid">${c.items.map(([ic, n, d, s]) => `<article class="prod"><div class="art"><i class='bx ${ic}'></i></div><div class="pbody"><h4>${n}</h4><p>${d}</p><div class="chips">${s.map(x => `<span>${x}</span>`).join('')}</div><a class="pbtn" href="${wa('Hello AlZohbie, I would like a quote for: ' + n) || 'contact.html?product=' + encodeURIComponent(n)}"${tgt}><i class='bx bxl-whatsapp'></i> Ask on WhatsApp</a></div></article>`).join('')}</div></div>`).join('');

// ===== Scroll reveal =====
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Loading page (shown once per browser session; set ONCE=false to show it on every visit) =====
const ONCE = true, root = document.documentElement, loader = document.getElementById('loader');
let counted = false;
function runCounters() {
    if (counted) return; counted = true;
    document.querySelectorAll('.stat b').forEach(el => {
        const target = +el.dataset.count, suffix = el.dataset.suffix || '';
        let n = 0;
        const step = () => { n = Math.min(target, n + Math.ceil(target / 60)); el.textContent = n.toLocaleString() + suffix; if (n < target) requestAnimationFrame(step); };
        step();
    });
}
if (!loader || root.classList.contains('seen')) { if (loader) loader.remove(); runCounters(); }
else {
    const bar = loader.querySelector('.ld-bar i'), pct = document.getElementById('ldPct'), t0 = Date.now();
    let p = 0, loaded = document.readyState === 'complete';
    addEventListener('load', () => loaded = true);
    setTimeout(() => loaded = true, 4000);
    const tick = setInterval(() => {
        const cap = loaded && Date.now() - t0 > 1500 ? 100 : 90;
        p = Math.min(cap, p + (cap - p) * 0.08 + 0.6);
        const done = p >= 99.5; if (done) p = 100;
        bar.style.width = p + '%'; pct.textContent = Math.round(p) + '%';
        if (done) {
            clearInterval(tick);
            setTimeout(() => {
                loader.classList.add('done'); root.classList.add('ready'); runCounters();
                if (ONCE) try { sessionStorage.setItem('azSeen', '1'); } catch (e) { }
                setTimeout(() => loader.remove(), 800);
            }, 250);
        }
    }, 30);
}

// ===== Solar calculator (method adapted from the diploma report) =====
const $ = id => document.getElementById(id);
if ($('kwp')) {
    const PR = 0.97 * 0.95 * 0.94 * 0.97 * 0.98, PANEL_W = 370, PANEL_AREA = 1.852, FUEL = 0.199, CO2 = 3.15;
    const fmt = (n, d = 0) => n.toLocaleString(undefined, { maximumFractionDigits: d });
    const calc = () => {
        const kwp = +$('kwp').value, ghi = +$('ghi').value, price = +$('price').value, cost = Math.max(0, +$('cost').value || 0);
        const kwh = kwp * ghi * PR, panels = Math.ceil(kwp * 1000 / PANEL_W), save = kwh * price, fuel = kwh * FUEL;
        $('kwpOut').textContent = kwp;
        $('rKwh').textContent = fmt(kwh);
        $('rPanels').textContent = fmt(panels);
        $('rArea').textContent = '≈ ' + fmt(panels * PANEL_AREA) + ' m² of roof';
        $('rSave').textContent = '$' + fmt(save);
        $('rPay').textContent = save > 0 ? fmt(cost * kwp / save, 1) : '-';
        $('rFuel').textContent = fmt(fuel);
        $('rCo2').textContent = fmt(fuel * CO2 / 1000, 1);
    };
    ['kwp', 'ghi', 'price', 'cost'].forEach(id => $(id).addEventListener('input', calc));
    calc();
}

// ===== Contact page (WhatsApp) =====
const f = $('cform');
if (f) {
    const items = [['bxl-whatsapp', 'WhatsApp', SITE.whatsapp && '+' + SITE.whatsapp, wa('Hello AlZohbie')], ['bx-phone', 'Call us', SITE.phone, SITE.phone && 'tel:' + SITE.phone], ['bx-map', 'Visit us', SITE.address, '']];
    $('info').innerHTML = items.filter(i => i[2]).map(([ic, t, v, h]) => `<a class="card" ${h ? `href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}` : ''}><i class='bx ${ic}'></i><div><h3>${t}</h3><p>${v}</p></div></a>`).join('');
    const p = new URLSearchParams(location.search).get('product');
    if (p) f.elements.message.value = `Hello, I would like a quote for: ${p}`;
    f.addEventListener('submit', e => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(f));
        const text = `Hello AlZohbie!\nName: ${d.name}${d.phone ? '\nPhone: ' + d.phone : ''}\nInterest: ${d.topic}\n\n${d.message}`;
        if (SITE.whatsapp) open(wa(text), '_blank');
        else $('status').textContent = 'WhatsApp is not connected yet: add your number to SITE at the top of app.js.';
    });
}
