(() => {
  const C = window.ESDEBELADA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SRC = (n, k) => window.IMG ? IMG[n] : `img/${n}-${k}.webp`;
  const im = (n, a, k = 'sm') => `<img src="${SRC(n, k)}" alt="${a}" loading="lazy" decoding="async">`;
  const wa = `https://wa.me/52${C.WHATSAPP_NUMBER}?text=${encodeURIComponent(C.WHATSAPP_MESSAGE)}`;
  const link = (sel, href) => $$(sel).forEach(a => { a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  const q = encodeURIComponent(C.ADDRESS);
  $('#map').src = `https://www.google.com/maps?q=${q}&output=embed`;
  $('#ver-map').href = C.MAP_URL || `https://www.google.com/maps/search/?api=1&query=${q}`;
  $$('[data-img]').forEach(i => i.src = SRC(i.dataset.img, i.dataset.k || 'lg'));

  const lb = $('#lb'), li = $('img', lb), lc = $('#lc'); let L = [], cur = 0;
  const show = i => { cur = (i + L.length) % L.length; li.src = SRC(L[cur][0], 'lg'); li.alt = L[cur][1]; lc.textContent = L[cur][1]; };
  const open = (list, i) => { L = list; show(i); lb.hidden = false; document.body.classList.add('lock'); $('.x', lb).focus(); };
  const close = () => { lb.hidden = true; document.body.classList.remove('lock'); };
  $('.x', lb).onclick = close; $('.pv', lb).onclick = () => show(cur - 1); $('.nx', lb).onclick = () => show(cur + 1);
  lb.onclick = e => { if (e.target === lb) close(); };
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  let tx = null; lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); tx = null; });

  const INST = [['inst-salon', 'Salón', 'Mobiliario, iluminación ambiental y pista LED'], ['inst-vip', 'Área VIP', 'Ventanales, sillones y ambiente privado'], ['inst-capilla', 'Capilla', 'Espacio para ceremonias religiosas'], ['inst-jardin', 'Jardín', 'Pasto sintético, senderos y espacios abiertos'],
    ['inst-fuente', 'Fuente', 'Elemento decorativo del jardín'], ['inst-cascada', 'Cascada', 'Muro de agua iluminado'], ['inst-cocina', 'Cocina', 'Área de preparación y servicio'], ['inst-fachada', 'Fachada', 'Arquitectura e imagen exterior']];
  const IL = INST.map(([n, t]) => [n, t + ' de EsDeBeLaDa']);
  $('#mos').innerHTML = INST.map(([n, t, d]) => `<figure class="rv">${im(n, t + ' de EsDeBeLaDa')}<figcaption>${t}<small>${d}</small></figcaption></figure>`).join('');
  $$('#mos figure').forEach((f, i) => f.onclick = () => open(IL, i));

  const CATS = { xv: 'XV años', cumple: 'Cumpleaños', esp: 'Celebraciones especiales', mont: 'Montajes y producción', pista: 'Pista LED', amb: 'Iluminación y ambientación', pant: 'Pantallas y montajes' };
  const EV = [['ev-xv', 'Decoración para XV años', ['xv'], '3/4'], ['ev-pista', 'Pista LED iluminada', ['pista', 'amb'], '4/3'], ['ev-cumple', 'Decoración de cumpleaños', ['cumple'], '3/4'], ['ev-azul', 'Montaje azul con pista LED', ['pista', 'mont'], '4/5'],
    ['ev-dulces', 'Mesa de dulces y arco de globos', ['esp', 'amb'], '4/5'], ['ev-escenario', 'Escenario y pantalla LED', ['pant', 'amb'], '3/4'], ['ev-clasico', 'Montaje clásico del salón', ['mont'], '4/5'], ['ev-rojo', 'Montaje rojo elegante', ['xv', 'mont'], '3/4'],
    ['ev-infantil', 'Montaje de fiesta infantil', ['esp', 'mont'], '1/1'], ['ev-rosa', 'Montaje rosa con pista LED', ['pista', 'mont'], '4/5'], ['ev-pantallas', 'Pista y pantallas', ['pant', 'pista'], '3/4'], ['ev-cumple3', 'Ambientación de cumpleaños', ['cumple', 'amb'], '4/5'],
    ['ev-banquete', 'Montaje de banquete', ['mont', 'amb'], '3/4'], ['ev-mesa', 'Mesa principal con ambientación', ['amb', 'mont'], '4/5'], ['ev-jardin', 'Montaje en jardín', ['mont'], '3/4'], ['ev-carpa', 'Mesa exterior con carpa', ['mont'], '4/5'],
    ['ev-social', 'Celebración con ceremonia en el jardín', ['esp'], '3/4'], ['ev-amplio', 'Salón con montaje amplio', ['mont'], '4/3']];
  const g = $('#masonry'); let vis = EV.map((_, i) => i);
  g.innerHTML = EV.map(([n, a, , r], i) => `<figure class="mi rv in" data-i="${i}" style="aspect-ratio:${r}"><button aria-label="Ampliar: ${a}">${im(n, a)}</button><figcaption>${a}</figcaption></figure>`).join('');
  $('#filters').innerHTML = `<button class="on" data-f="all">Todos</button>` + Object.entries(CATS).map(([k, v]) => `<button data-f="${k}">${v}</button>`).join('');
  $$('#filters button').forEach(b => b.onclick = () => {
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b)); vis = [];
    $$('.mi', g).forEach((f, i) => { const ok = b.dataset.f === 'all' || EV[i][2].includes(b.dataset.f); f.hidden = !ok; if (ok) vis.push(i); });
    g.scrollLeft = 0;
  });
  g.onclick = e => { const f = e.target.closest('.mi'); if (f) open(vis.map(i => [EV[i][0], EV[i][1]]), vis.indexOf(+f.dataset.i)); };

  const DEP = [['dep-sala', 'Sala'], ['dep-cocina', 'Cocina'], ['dep-rec1', 'Habitación'], ['dep-rec2', 'Habitación con clóset'], ['dep-bano', 'Baño completo'], ['dep-medio', 'Medio baño']];
  $('#dgal').innerHTML = DEP.map(([n, t]) => `<figure>${im(n, t + ' del departamento')}<figcaption>${t}</figcaption></figure>`).join('');
  $$('#dgal figure').forEach((f, i) => f.onclick = () => open(DEP.map(([n, t]) => [n, t + ' del departamento']), i));

  const PK = ['PROM NIGHT', 'GARDEN', 'COOPER', 'BRONCE', 'SILVER', 'GOLD'];
  const pkSrc = n => { const k = n.toLowerCase().replace(' ', '-'); return (window.PKIMG && PKIMG[k]) || `img/paquetes/${k}.webp`; };
  $('#pk').innerHTML = PK.map(n => `<article class="pk rv"><div class="im"><img src="${pkSrc(n)}" alt="Portada del paquete ${n}" loading="lazy"></div><div class="tx"><p class="pdet">Consulta los detalles de cada paquete con nuestro asesor o durante una visita agendada</p><a class="btn" data-cal>AGENDA TU VISITA</a></div></article>`).join('');

  const IC = {
    'DJ': 'M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H4zM17 15h3v5h-3z', 'Mesa de snacks': 'M4 11h16l-1.5 8h-13zM7 11a5 5 0 0 1 10 0', 'Carpa': 'M2 20L12 4l10 16M2 20h20M12 4v16M8 20c0-4 2-6 4-6s4 2 4 6',
    'Juegos infantiles': 'M12 3a6 6 0 0 1 6 6c0 4-3 7-6 8-3-1-6-4-6-8a6 6 0 0 1 6-6zM12 17l-1.5 3h3zM12 20v2', 'Cabina fotográfica': 'M3 8h4l2-3h6l2 3h4v11H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    'Banquete': 'M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4', 'Barra de meseros': 'M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v6M8 21h8', 'Ceremonias religiosas': 'M12 3v18M6 9h12',
    'Coristas': 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6', 'Instrumentales': 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'};
  $('#sv').innerHTML = Object.entries(IC).map(([t, p]) => `<article class="rv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg><h3>${t}</h3></article>`).join('');

  link('[data-cal]', C.CALENDAR_URL); link('[data-wa]', wa); link('#ver-map', $('#ver-map').href);
  const h = $('header'), nav = $('nav');
  $('#burger').onclick = () => { const o = nav.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); };
  $$('nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); }));
  const sc = () => h.classList.toggle('sc', scrollY > 40); sc(); addEventListener('scroll', sc, { passive: true });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
  $$('.rv:not(.in)').forEach(el => io.observe(el));
})();
