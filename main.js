const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const dishes = MENU.flatMap(s => s.dishes);
const order = {};
let lang = 'en', waiterView = false;

const t = (key, v = {}) => TEXT[lang][key].replace(/\{(\w)\}/g, (_, k) => v[k]);
const euros = n => lang === 'es' ? `${n}\u00a0€` : `€${n}`;
const count = () => dishes.reduce((n, d) => n + (order[d.id] || 0), 0);
const total = () => dishes.reduce((n, d) => n + (order[d.id] || 0) * d.price, 0);

$('#tabs').innerHTML = MENU.map(s => `<a href="#${s.id}"></a>`).join('');
$('#menu').innerHTML = MENU.map(s => `
  <section id="${s.id}" aria-labelledby="${s.id}-h">
    <h2 id="${s.id}-h"></h2>
    <div class="grid">${s.dishes.map(d => `
      <article class="card" data-dish="${d.id}" style="--c:${d.color}">
        <div class="words"><h3></h3><p class="desc"></p></div>
        <img src="img/${d.id}.webp" alt="">
        <div class="buy"><span class="price"></span>
          <button class="add" type="button"><span class="add-word"></span><span class="n" aria-hidden="true">+</span></button></div>
      </article>`).join('')}
    </div>
  </section>`).join('');

function render() {
  const n = count();
  for (const d of dishes) {
    const card = $(`[data-dish="${d.id}"]`), q = order[d.id] || 0;
    $('h3', card).textContent = d[lang][0];
    $('.desc', card).textContent = d[lang][1];
    $('.price', card).textContent = euros(d.price);
    $('.add-word', card).textContent = t('add');
    $('.n', card).textContent = q || '+';
    $('.add', card).classList.toggle('on', q > 0);
    $('.add', card).setAttribute('aria-label', t('addDish', { d: d[lang][0] }) + (q ? `, ${t('inOrder', { n: q })}` : ''));
  }
  $('#bar').hidden = !n;
  document.body.classList.toggle('has-order', n > 0);
  $('#bar-count').textContent = `${n} ${t(n === 1 ? 'item' : 'items')}`;
  $('#bar-total').textContent = $('#total').textContent = euros(total());
  renderSheet();
}

function renderSheet() {
  const picked = dishes.filter(d => order[d.id]);
  $('#sheet').classList.toggle('for-waiter', waiterView);
  $('#sheet-title').textContent = t(waiterView ? 'forWaiter' : 'order');
  $('#note').textContent = t(waiterView ? 'noteWaiter' : 'note');
  $('#waiter').textContent = t(waiterView ? 'edit' : 'waiter');
  $('#lines').innerHTML = picked.map(d => {
    const name = d[lang][0], q = order[d.id];
    // Staff know the paper menu's English names, so keep them visible in Spanish.
    const kitchen = lang === 'es' && d.en[0] !== name ? `<small lang="en">${d.en[0]}</small>` : '';
    return waiterView
      ? `<li><b class="q">${q}</b><span class="name">${name}${kitchen}</span><span>${euros(q * d.price)}</span></li>`
      : `<li style="--c:${d.color}"><img src="img/${d.id}.webp" alt=""><span class="name">${name}<small>${euros(q * d.price)}</small></span>
          <span class="step"><button type="button" data-id="${d.id}" data-by="-1" aria-label="${t('less', { d: name })}">−</button><b>${q}</b>
          <button type="button" data-id="${d.id}" data-by="1" aria-label="${t('more', { d: name })}">+</button></span></li>`;
  }).join('');
}

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = t('title');
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $$('#lang span').forEach(el => el.classList.toggle('on', el.dataset.l === lang));
  $('#lang').setAttribute('aria-label', t('switchTo'));
  $('#tabs').setAttribute('aria-label', t('sections'));
  $('#close').setAttribute('aria-label', t('close'));
  $$('#tabs a').forEach((a, i) => { a.textContent = MENU[i][lang]; });
  MENU.forEach(s => { $(`#${s.id}-h`).textContent = s[lang]; });
  render();
}

function change(id, by) {
  order[id] = Math.max(0, (order[id] || 0) + by);
  render();
  const d = dishes.find(x => x.id === id);
  $('#live').textContent = `${d[lang][0]}: ${t('inOrder', { n: order[id] })}. ${t('total')} ${euros(total())}`;
}

$('#lang').addEventListener('click', () => setLang(lang === 'en' ? 'es' : 'en'));
$('#menu').addEventListener('click', e => {
  const b = e.target.closest('.add');
  if (b) change(b.closest('.card').dataset.dish, 1);
});
$('#bar').addEventListener('click', () => {
  waiterView = false;
  renderSheet();
  $('#sheet').showModal();
  $('#sheet-title').focus();
});
$('#close').addEventListener('click', () => $('#sheet').close());
$('#sheet').addEventListener('click', e => {
  if (e.target === $('#sheet')) {
    // The dialog's own padding also reports as the dialog, so check the point.
    if (e.clientY < $('#sheet').getBoundingClientRect().top) $('#sheet').close();
    return;
  }
  const b = e.target.closest('[data-by]');
  if (!b) return;
  const { id, by } = b.dataset;
  change(id, +by);
  if (!count()) return $('#sheet').close();
  ($(`#lines [data-id="${id}"][data-by="${by}"]`) || $('#sheet-title')).focus();
});
$('#waiter').addEventListener('click', () => {
  waiterView = !waiterView;
  renderSheet();
  $('#sheet').scrollTop = 0;
  $('#sheet-title').focus();
});

function markTab() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let now = 0;
  MENU.forEach((s, i) => { if ($(`#${s.id}`).getBoundingClientRect().top < 140) now = i; });
  if (atEnd) now = MENU.length - 1;
  $$('#tabs a').forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', markTab, { passive: true });

setLang('en');
markTab();
