/* Services preview: opt-in via ?services-preview=hotels.
   Affiliate destinations are read from the existing localized header. */
import { SERVICE_CARDS } from './services-preview-copy.js';

const COPY = {
    en: {
        title: 'Everything for your next trip.', kicker: 'Travel essentials',
        intro: 'Useful services. Your choice of where to book.', categories: 'Plan your journey',
        choose: 'Choose a service', hotels: 'Find your kind of stay',
        back: 'All services', close: 'Close services', open: 'Open', tab: 'Opens in a new tab',
        affiliate: 'Partner links. We may earn a commission on bookings.',
        illustration: 'Illustration',
        expedia: { tag: 'Hotels & holiday packages', title: 'A stay worth looking forward to.',
            text: 'Explore hotels and resorts, or bring flights and a stay together in one trip.' },
        booking: { tag: 'Hotels, apartments & villas', title: 'Find a place that feels like you.',
            text: 'Browse places to stay and compare locations, guest reviews and booking conditions.' }
    },
    ru: {
        title: 'Всё для вашей поездки.', kicker: 'Сервисы для путешествия',
        intro: 'Полезные инструменты. Вы выбираете, где бронировать.', categories: 'Спланировать поездку',
        choose: 'Выберите сервис', hotels: 'Найдите свой формат отдыха',
        back: 'Все сервисы', close: 'Закрыть сервисы', open: 'Открыть', tab: 'Откроется в новой вкладке',
        affiliate: 'Партнёрские ссылки. Мы можем получать комиссию за бронирования.',
        illustration: 'Иллюстрация',
        expedia: { tag: 'Отели и пакетные поездки', title: 'Отдых, которого хочется ждать.',
            text: 'Выбирайте отели и курорты или объединяйте перелёт и проживание в одну поездку.' },
        booking: { tag: 'Отели, апартаменты и виллы', title: 'Место, в котором вам хорошо.',
            text: 'Сравнивайте варианты проживания, расположение, отзывы гостей и условия бронирования.' }
    },
    ua: {
        title: 'Усе для вашої подорожі.', kicker: 'Сервіси для подорожі',
        intro: 'Корисні інструменти. Ви обираєте, де бронювати.', categories: 'Спланувати подорож',
        choose: 'Оберіть сервіс', hotels: 'Знайдіть свій формат відпочинку',
        back: 'Усі сервіси', close: 'Закрити сервіси', open: 'Відкрити', tab: 'Відкриється в новій вкладці',
        affiliate: 'Партнерські посилання. Ми можемо отримувати комісію за бронювання.',
        illustration: 'Ілюстрація',
        expedia: { tag: 'Готелі та пакетні подорожі', title: 'Відпочинок, на який чекаєш.',
            text: 'Обирайте готелі та курорти або поєднуйте переліт і проживання в одну подорож.' },
        booking: { tag: 'Готелі, апартаменти та вілли', title: 'Місце, де вам добре.',
            text: 'Порівнюйте варіанти проживання, розташування, відгуки гостей та умови бронювання.' }
    }
};

const ICONS = [
    '<path d="M4 20V5h10v15m0-10h6v10M2 20h20M8 9h2m-2 4h2m-2 4h2m9-3h1"/>',
    '<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/>',
    '<path d="M4 16h16V8H4v8Zm0 0v3m16-3v3M4 12h16M8 8V5h8v3"/><path d="M7 14h1m8 0h1"/>',
    '<path d="m4 10 2-5h12l2 5v8H4v-8Zm0 0h16M7 14h2m6 0h2M6 18v2m12-2v2"/>',
    '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/>',
    '<path d="m12 2 8 3v6c0 5-8 11-8 11S4 16 4 11V5l8-3Z"/><path d="m8 11 3 3 5-6"/>'
];
const icon = value => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${value}</svg>`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export async function initServicesPreview({ base = '', lang = 'en', headerHtml } = {}) {
    const original = document.querySelector('#site-header .nav-link.has-dropdown');
    if (!original || document.getElementById('services-preview-dialog')) return;
    const navItem = original.closest('.nav-item');
    const source = navItem.querySelector('.dropdown-menu');
    // Read the original template: the site's affiliate script may temporarily
    // clear href attributes in the live DOM while processing newly added links.
    const template = new DOMParser().parseFromString(headerHtml, 'text/html');
    const groups = [...template.querySelectorAll('.dropdown-subitem')].map(group => ({
        label: group.querySelector('button').textContent.trim(),
        links: [...group.querySelectorAll('a')].map(link => ({
            name: link.textContent.trim(), href: link.getAttribute('href'),
            rel: link.getAttribute('rel'), target: link.getAttribute('target')
        }))
    }));
    if (groups.length !== ICONS.length || groups.some(group => !group.links.length)) return;
    const t = COPY[lang] || COPY.en;
    const asset = name => `${base}/assets/images/services/${name}`;
    for (const group of groups) {
        group.partners = group.links.map(link => {
            const slug = link.name.toLowerCase().replace(/\s+/g, '-');
            const key = slug === 'booking.com' ? 'booking' : slug;
            const logo = `${key}-logo.${key === 'visitorscoverage' ? 'png' : 'svg'}`;
            if (key === 'expedia' || key === 'booking') return { ...link, key, ...t[key], logo };
            const copy = SERVICE_CARDS[key];
            if (!copy) return null;
            const [tag, title, text] = copy[lang] || copy.en;
            return { ...link, key, tag, title, text, logo };
        });
        if (group.partners.includes(null)) return;
    }
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = `${base}/assets/css/services-preview.css`;
    await new Promise((resolve, reject) => {
        css.onload = resolve;
        css.onerror = () => { css.remove(); reject(new Error('Preview CSS unavailable')); };
        document.head.append(css);
    });
    const dialog = document.createElement('dialog');
    dialog.id = 'services-preview-dialog';
    dialog.className = 'sp-dialog';
    dialog.setAttribute('aria-labelledby', 'sp-title');
    dialog.dataset.view = 'categories';
    dialog.innerHTML = `
      <div class="sp-shell">
        <div class="sp-heading">
          <div><p class="sp-eyebrow">Travel Radar LK <span> / </span> ${t.kicker}</p>
            <h2 id="sp-title">${t.title}</h2><p class="sp-intro">${t.intro}</p></div>
          <button type="button" class="sp-close" aria-label="${t.close}" autofocus>${icon('<path d="m6 6 12 12M6 18 18 6"/>')}</button>
        </div>
        <div class="sp-layout">
          <div class="sp-categories"><p class="sp-label">${t.categories}</p>
            ${groups.map((group,index) => `<button type="button" class="sp-category" data-category="${index}" aria-pressed="${index===0}" aria-controls="sp-detail">${icon(ICONS[index])}<span>${esc(group.label)}</span><span class="sp-category-arrow" aria-hidden="true">↗</span></button>`).join('')}
            <p class="sp-category-note">${t.intro}</p>
          </div>
          <div class="sp-detail" id="sp-detail">
            <button type="button" class="sp-back">${icon('<path d="m14 6-6 6 6 6"/>')}${t.back}</button>
            ${groups.map(({ partners }, category) => `<div class="sp-service-group" ${category === 0 ? '' : 'hidden'}>
              <div class="sp-partner-list"><p class="sp-label">${t.choose}</p>
                ${partners.map((p,index)=>`<a class="sp-partner" data-partner="${p.key}" href="${esc(p.href)}" target="${esc(p.target)}" rel="${esc(p.rel)}" aria-describedby="sp-external-note">
                  <span class="sp-partner-number">${String(index + 1).padStart(2, '0')}</span><span><strong>${esc(p.name)}</strong><small>${p.tag}</small></span><span aria-hidden="true">↗</span></a>`).join('')}
                ${category === 0 ? `<p class="sp-partner-foot">${t.hotels}</p>` : ''}
              </div>
              <div class="sp-cards">
                ${partners.map(p=>`<article class="sp-card" data-card="${p.key}" aria-label="${esc(p.name)}">
                  <div class="sp-cover"><img class="sp-photo" data-src="${asset(p.key+'-cover-v1.webp')}" alt="" width="1536" height="1024" decoding="async">
                    <span class="sp-brand"><img src="${asset(p.logo)}" alt="${esc(p.name)}" width="156" height="35"></span>
                    <span class="sp-image-note">${t.illustration}</span>
                  </div>
                  <div class="sp-card-body"><p class="sp-label">${p.tag}</p><h3>${p.title}</h3><p class="sp-description">${p.text}</p>
                    <a class="sp-cta" href="${esc(p.href)}" target="${esc(p.target)}" rel="${esc(p.rel)}" aria-describedby="sp-external-note">${t.open} ${esc(p.name)} <span aria-hidden="true">↗</span></a>
                  </div>
                </article>`).join('')}
              </div>
            </div>`).join('')}
          </div>
        </div>
        <div class="sp-footer"><span>${t.affiliate}</span><span id="sp-external-note">${t.tab} ↗</span></div>
      </div>`;
    document.body.append(dialog);
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'nav-link sp-trigger';
    trigger.textContent = original.textContent;
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.setAttribute('aria-expanded','false');
    original.replaceWith(trigger);
    source.hidden = true;
    navItem.classList.add('sp-nav-item');
    // Desktop is a non-modal dropdown. Its scrim starts below the header;
    // the transparent bridge connects the trigger to the bottom of the header.
    const scrim = document.createElement('div');
    scrim.className = 'sp-scrim';
    scrim.hidden = true;
    scrim.setAttribute('aria-hidden', 'true');
    const bridge = document.createElement('div');
    bridge.className = 'sp-hover-bridge';
    bridge.hidden = true;
    bridge.setAttribute('aria-hidden', 'true');
    document.body.append(scrim, bridge);
    let mobileWasOpen = false;
    let modal = false;
    let oldOverflow = '';
    let partnerTimer;
    let categoryTimer;
    let openTimer;
    let closeTimer;
    const narrow = matchMedia('(max-width: 1024px)');
    const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
    const panes = [...dialog.querySelectorAll('.sp-service-group')];
    let activePane = panes[0];
    function selectPartner(key) {
        clearTimeout(partnerTimer);
        activePane.querySelectorAll('.sp-partner').forEach(link => {
            link.classList.toggle('is-selected', link.dataset.partner === key);
        });
        activePane.querySelectorAll('.sp-card').forEach(card => {
            card.hidden = !narrow.matches && card.dataset.card !== key;
            const photo = card.querySelector('[data-src]');
            if (!card.hidden && photo) {
                photo.src = photo.dataset.src;
                delete photo.dataset.src;
            }
        });
    }
    function selectCategory(index) {
        clearTimeout(categoryTimer);
        dialog.querySelectorAll('.sp-category').forEach(button => button.setAttribute('aria-pressed',String(+button.dataset.category === index)));
        activePane.hidden = true;
        activePane = panes[index];
        activePane.hidden = false;
        selectPartner(groups[index].partners[0].key);
        dialog.dataset.view = 'detail';
        if (narrow.matches) {
            dialog.querySelector('.sp-shell').scrollTop=0;
            dialog.querySelector('.sp-back').focus({preventScroll:true});
        }
    }
    function clearHoverTimers() {
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        clearTimeout(categoryTimer);
    }
    function positionDesktop() {
        const header = document.querySelector('#site-header .header').getBoundingClientRect();
        const button = trigger.getBoundingClientRect();
        dialog.style.setProperty('--sp-header-bottom', `${header.bottom}px`);
        scrim.style.top = `${header.bottom}px`;
        bridge.style.cssText = `left:${button.left}px;top:${button.bottom}px;width:${button.width}px;height:${Math.max(0, header.bottom - button.bottom)}px`;
    }
    function close({ restoreFocus = true } = {}) {
        clearHoverTimers();
        if (!dialog.open) return;
        clearTimeout(partnerTimer);
        const focusInside = dialog.contains(document.activeElement);
        dialog.close();
        scrim.hidden = true;
        bridge.hidden = true;
        trigger.setAttribute('aria-expanded','false');
        if (modal) {
            document.body.style.overflow = oldOverflow;
            if (mobileWasOpen && narrow.matches && !document.getElementById('navMenu').classList.contains('active')) document.getElementById('mobileToggle').click();
        }
        if (restoreFocus && (modal || focusInside)) trigger.focus({preventScroll:true});
        modal = false;
    }
    function open({ keyboard = false } = {}) {
        clearHoverTimers();
        if (dialog.open) return;
        modal = narrow.matches;
        mobileWasOpen=document.getElementById('navMenu').classList.contains('active');
        if (mobileWasOpen) document.getElementById('mobileToggle').click();
        if (modal) {
            oldOverflow=document.body.style.overflow;
            document.body.style.overflow='hidden';
        }
        dialog.dataset.view=narrow.matches ? 'categories' : 'detail';
        if (!narrow.matches) selectCategory(0);
        if (modal) {
            dialog.showModal();
        } else {
            positionDesktop();
            // Setting open avoids show() moving focus on mere mouse hover.
            dialog.setAttribute('open', '');
            scrim.hidden = false;
            bridge.hidden = false;
            if (keyboard) dialog.querySelector('.sp-category').focus({preventScroll:true});
        }
        dialog.querySelector('.sp-shell').scrollTop=0;
        trigger.setAttribute('aria-expanded','true');
    }
    function scheduleClose() {
        clearTimeout(openTimer);
        clearTimeout(closeTimer);
        if (narrow.matches) return;
        closeTimer = setTimeout(() => {
            // Keyboard users may move the mouse away while using the panel.
            if (dialog.querySelector(':focus-visible')) return;
            close({ restoreFocus: false });
        }, 250);
    }
    trigger.addEventListener('click', event => {
        if (dialog.open) close();
        else open({ keyboard: event.detail === 0 });
    });
    navItem.addEventListener('pointerenter', () => {
        if (narrow.matches || !hoverPointer.matches) return;
        clearHoverTimers();
        openTimer = setTimeout(() => open(), 120);
    });
    navItem.addEventListener('pointerleave', scheduleClose);
    [dialog, bridge].forEach(element => {
        element.addEventListener('pointerenter', () => clearTimeout(closeTimer));
        element.addEventListener('pointerleave', scheduleClose);
    });
    trigger.addEventListener('keydown', event => {
        if (narrow.matches) return;
        if (event.key === 'ArrowDown' || (event.key === 'Tab' && !event.shiftKey && dialog.open)) {
            event.preventDefault();
            open();
            dialog.querySelector('.sp-category').focus({preventScroll:true});
        }
    });
    dialog.addEventListener('keydown', event => {
        if (modal || event.key !== 'Tab') return;
        const focusable = [...dialog.querySelectorAll('button, a[href]')].filter(el => el.getClientRects().length);
        if (event.shiftKey && document.activeElement === focusable[0]) {
            event.preventDefault();
            trigger.focus({preventScroll:true});
        } else if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
            const headerLinks = [...document.querySelectorAll('#site-header a[href], #site-header button')].filter(el => el.getClientRects().length);
            const next = headerLinks[headerLinks.indexOf(trigger) + 1];
            if (next) { event.preventDefault(); next.focus({preventScroll:true}); }
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && dialog.open && !modal) {
            event.preventDefault();
            close();
        }
    });
    document.addEventListener('focusin', event => {
        if (dialog.open && !modal && !dialog.contains(event.target) && event.target !== trigger) close({restoreFocus:false});
    });
    document.addEventListener('pointerdown', event => {
        if (dialog.open && !modal && !dialog.contains(event.target) && !navItem.contains(event.target)) close({restoreFocus:false});
    });
    window.addEventListener('blur', () => { if (!modal) close({restoreFocus:false}); });
    window.addEventListener('resize', () => { if (dialog.open && !modal && !narrow.matches) positionDesktop(); });
    dialog.querySelector('.sp-close').addEventListener('click',()=>close());
    dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
    dialog.addEventListener('click',event=>{if(event.target===dialog) close();});
    dialog.querySelector('.sp-back').addEventListener('click',()=>{
        dialog.dataset.view='categories';
        dialog.querySelector('.sp-shell').scrollTop=0;
        dialog.querySelector('.sp-category[aria-pressed="true"]').focus({preventScroll:true});
    });
    dialog.querySelectorAll('.sp-category').forEach(button => {
        const index = Number(button.dataset.category);
        button.addEventListener('click', () => selectCategory(index));
        button.addEventListener('pointerenter', event => {
            clearTimeout(categoryTimer);
            if (event.pointerType !== 'mouse' || narrow.matches || !hoverPointer.matches || activePane === panes[index]) return;
            categoryTimer = setTimeout(() => selectCategory(index), 170);
        });
        button.addEventListener('pointerleave', () => clearTimeout(categoryTimer));
    });
    dialog.querySelectorAll('.sp-partner').forEach(link=>{
        link.addEventListener('pointerenter',()=>{
            if (narrow.matches || !hoverPointer.matches) return;
            clearTimeout(partnerTimer);
            partnerTimer=setTimeout(()=>selectPartner(link.dataset.partner),100);
        });
        link.addEventListener('pointerleave',()=>clearTimeout(partnerTimer));
        link.addEventListener('focus',()=>selectPartner(link.dataset.partner));
    });
    narrow.addEventListener('change',()=>{
        clearHoverTimers();
        if (dialog.open) close();
    });
}
