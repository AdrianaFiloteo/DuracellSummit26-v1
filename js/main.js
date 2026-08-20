(function () {
  var state = { lang: 'es', activeDay: 10, openDay: 10 };

  function t(key) { return i18n[state.lang][key]; }

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = i18n[state.lang][key];
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('.contact-email').forEach(function (el) {
      el.textContent = contactEmail[state.lang];
    });
    document.documentElement.lang = state.lang;
  }

  function setLangButtons() {
    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });
  }

  function renderRestaurants() {
    var list = state.lang === 'es' ? restaurantsEs : restaurantsEn;
    var html = list.map(function (r) {
      return '<div class="r-card"><div class="r-card-inner">' +
        '<div class="r-name">' + r.name + '</div>' +
        '<div class="r-cuisine">' + r.cuisine + '</div>' +
        '<div class="r-hours">' + r.hours + '</div>' +
        '</div></div>';
    }).join('');
    document.getElementById('restaurants-grid').innerHTML = html;
    document.getElementById('restaurants-grid-m').innerHTML = html;
  }

  function agendaItemHtml(it, cls) {
    var time = it.time && it.time.trim() ? '<div class="' + cls + '-time">' + it.time + '</div>' : '';
    var detail = it.detail ? '<div class="' + cls + '-detail">' + it.detail + '</div>' : '';
    var dress = it.dresscode ? '<div class="' + cls + '-dress">Dress Code: ' + it.dresscode + '</div>' : '';
    return '<div class="' + (cls === 'agenda' ? 'agenda-item' : 'acc-item') + '">' + time +
      '<div><div class="' + cls + '-title">' + it.title + '</div>' + detail + dress + '</div></div>';
  }

  function renderTabs() {
    var list = state.lang === 'es' ? agendaEs : agendaEn;
    var tabsHtml = list.map(function (d) {
      var active = d.day === state.activeDay;
      return '<button type="button" class="tab-btn' + (active ? ' active' : '') + '" data-day="' + d.day + '">' +
        '<div class="tab-btn-inner"><span>' + d.label + '</span></div></button>';
    }).join('');
    document.getElementById('tabs-row').innerHTML = tabsHtml;

    var day = list.find(function (d) { return d.day === state.activeDay; });
    var bg = "url('assets/imagenes/venue-1.jpeg')";
    var itemsHtml = day.items.map(function (it) { return agendaItemHtml(it, 'agenda'); }).join('');
    var contentHtml = '<div class="day-card"><div class="day-card-inner" style="background-image: linear-gradient(120deg, rgba(0,0,0,0.88), rgba(0,0,0,0.72)), ' + bg + ';">' +
      '<div class="day-card-grid">' +
      '<div class="day-num-wrap"><span class="day-month">' + t('agenda_month') + '</span><span class="day-num">' + day.day + '</span></div>' +
      '<div class="day-items">' + itemsHtml + '</div>' +
      '</div></div></div>';
    document.getElementById('tabs-content').innerHTML = contentHtml;

    document.querySelectorAll('#tabs-row .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeDay = parseInt(btn.getAttribute('data-day'), 10);
        renderTabs();
      });
    });
  }

  function renderAccordion() {
    var list = state.lang === 'es' ? agendaEs : agendaEn;
    var html = list.map(function (d) {
      var open = d.day === state.openDay;
      var itemsHtml = d.items.map(function (it) { return agendaItemHtml(it, 'acc'); }).join('');
      return '<div class="accordion-item">' +
        '<button type="button" class="acc-head' + (open ? ' open' : '') + '" data-day="' + d.day + '">' +
        '<div class="acc-head-inner">' +
        '<div style="display:flex;align-items:baseline;gap:10px;"><span class="acc-day">' + d.day + '</span><span class="acc-label">' + d.label + '</span></div>' +
        '<span class="acc-icon">' + (open ? '–' : '+') + '</span>' +
        '</div></button>' +
        '<div class="acc-body' + (open ? ' open' : '') + '">' + itemsHtml + '</div>' +
        '</div>';
    }).join('');
    document.getElementById('accordion-agenda').innerHTML = html;

    document.querySelectorAll('#accordion-agenda .acc-head').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var day = parseInt(btn.getAttribute('data-day'), 10);
        state.openDay = state.openDay === day ? null : day;
        renderAccordion();
      });
    });
  }

  var weatherIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a67c" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>';
  var currencyIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a67c" stroke-width="1.5"><path d="M12 3v18M16 7.5c0-1.7-1.8-2.5-4-2.5s-4 1-4 3 1.8 2.7 4 3 4 1.1 4 3-1.8 3-4 3-4-.8-4-2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var clockIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a67c" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>';
  var plugIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a67c" stroke-width="1.4"><path d="M5 2.5v3M8 2.5v3M2 6.8a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2.6a4 4 0 0 1-4 4 4 4 0 0 1-4-4z" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 13.4v1.4c0 2.7 2.2 4.9 4.9 4.9h9.4" stroke-linecap="round"/><circle cx="22" cy="19.7" r="1" fill="#f9a67c" stroke="none"/><rect x="13" y="3.5" width="9.5" height="9.5" rx="2"/><circle cx="17.7" cy="8.2" r="3.4"/><path d="M14.3 8.2h.5M20.6 8.2h.5M16.7 6.9v1.1M18.7 6.9v1.1" stroke-linecap="round"/></svg>';
  var vanIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a67c" stroke-width="1.4"><path d="M9.3 6h5.4c1 0 1.9.6 2.4 1.5l2 3.5 2.3 1c.6.3 1 .9 1 1.6v1.4a1.5 1.5 0 0 1-1.5 1.5H19" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.9 7.5 5 11l-2.3 1c-.6.3-1 .9-1 1.6v1.4A1.5 1.5 0 0 0 3.2 16.5H5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 16.5h9" stroke-linecap="round"/><circle cx="5.5" cy="16.5" r="2.3"/><circle cx="18.5" cy="16.5" r="2.3"/></svg>';

  function tzListHtml() {
    var list = state.lang === 'es' ? timezonesEs : timezonesEn;
    return list.map(function (tz) {
      return '<div class="tz-row"><span>' + tz.country + '</span><span class="tz-offset">' + tz.offset + '</span></div>';
    }).join('');
  }

  function tipsCardsHtml(isDesktop) {
    var tzCardClass = isDesktop ? 'tip-card span2' : 'tip-card';
    return [
      '<div class="tip-card"><div class="tip-card-inner"><div class="tip-icon">' + weatherIcon + '</div>' +
        '<div class="tip-title">' + t('tips_weather_title') + '</div>' +
        '<div class="tip-lines"><div>' + t('tips_weather_l1') + '</div><div>' + t('tips_weather_l2') + '</div></div></div></div>',
      '<div class="tip-card"><div class="tip-card-inner"><div class="tip-icon">' + currencyIcon + '</div>' +
        '<div class="tip-title">' + t('tips_currency_title') + '</div>' +
        '<div class="tip-lines"><div>' + t('tips_currency_l1') + '</div><div>' + t('tips_currency_l2') + '</div></div></div></div>',
      '<div class="' + tzCardClass + '"><div class="tip-card-inner"><div class="tip-icon">' + clockIcon + '</div>' +
        '<div class="tip-title">' + t('tips_timezone_title') + '</div><div class="tz-list">' + tzListHtml() + '</div></div></div>',
      '<div class="tip-card"><div class="tip-card-inner"><div class="tip-icon">' + plugIcon + '</div>' +
        '<div class="tip-title">' + t('tips_voltage_title') + '</div>' +
        '<div class="tip-lines"><div>' + t('tips_voltage_l1') + '</div><div>' + t('tips_voltage_l2') + '</div><div>' + t('tips_voltage_l3') + '</div></div>' +
        '<img class="voltage-img" src="assets/imagenes/voltaje-enchufes.png" alt="Enchufes tipo A y B"></div></div>',
      '<div class="tip-card"><div class="tip-card-inner"><div class="tip-icon">' + vanIcon + '</div>' +
        '<div class="tip-title">' + t('tips_transfers_title') + '</div>' +
        '<div class="tip-lines"><div>' + t('tips_transfers_l1') + '</div><div>' + t('tips_transfers_l2') + '</div></div></div></div>'
    ].join('');
  }

  function renderTips() {
    document.getElementById('tips-grid').innerHTML = tipsCardsHtml(true);
    document.getElementById('tips-grid-m').innerHTML = tipsCardsHtml(false);
  }

  function dresscodeHtml(cls) {
    var list = state.lang === 'es' ? dresscodeEs : dresscodeEn;
    var titleCls = cls === 'm' ? 'dc-title-m' : 'dc-title';
    var itemsCls = cls === 'm' ? 'dc-items-m' : 'dc-items';
    var gridCls = cls === 'm' ? 'dc-grid-m' : 'dc-grid';
    var blockCls = cls === 'm' ? 'dresscode-block-m' : 'dresscode-block';
    return list.map(function (block) {
      var imgs = block.images.map(function (img) {
        return '<div class="dc-img"><img src="' + img.src + '" alt="' + img.label + '"></div>';
      }).join('');
      return '<div class="' + blockCls + '">' +
        '<div class="' + titleCls + '">' + block.title + '</div>' +
        '<div class="' + itemsCls + '">' + block.itemsLine + '</div>' +
        '<div class="' + gridCls + '">' + imgs + '</div>' +
        '</div>';
    }).join('');
  }

  function renderDresscode() {
    document.getElementById('dresscode-blocks').innerHTML = dresscodeHtml('d');
    document.getElementById('dresscode-blocks-m').innerHTML = dresscodeHtml('m');
  }

  function renderEticketList() {
    var items = state.lang === 'es' ? eticketItemsEs : eticketItemsEn;
    var html = items.map(function (i) { return '<li>' + i + '</li>'; }).join('');
    document.getElementById('eticket-list').innerHTML = html;
    document.getElementById('eticket-list-m').innerHTML = html;
  }

  function renderAll() {
    applyStaticI18n();
    setLangButtons();
    renderRestaurants();
    renderTabs();
    renderAccordion();
    renderTips();
    renderDresscode();
    renderEticketList();
  }

  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.lang = btn.getAttribute('data-lang');
      renderAll();
    });
  });

  var hamburgerBtn = document.getElementById('hamburger-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  hamburgerBtn.addEventListener('click', function () {
    var open = mobileMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', open);
    hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburgerBtn.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // scroll-spy: highlight the active nav link per visible section
  var sectionIds = ['venue', 'agenda', 'tips', 'dresscode', 'documentacion', 'contacto'];
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.id.replace(/-m$/, '');
      document.querySelectorAll('a[data-nav]').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-nav') === id);
      });
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
  sectionIds.forEach(function (id) {
    var d = document.getElementById(id);
    var m = document.getElementById(id + '-m');
    if (d) observer.observe(d);
    if (m) observer.observe(m);
  });

  renderAll();
})();
