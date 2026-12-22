import { minimumPreferences, preferences, validPreferences } from './mexico-recommendations.js';
import { copy } from './locale.js';
import { districtActionMarkup } from './hotel-options.js';
import { districtThumbnail } from './saved-plan-view.js';

const labels = Object.fromEntries(preferences);

export function priorityPickerMarkup(id) {
  return `
    <div class="mj-picker" data-mj-picker>
      <div class="mj-preferences" role="group" aria-labelledby="${id}-preferences-title" aria-describedby="${id}-priority-hint">
        <h4 id="${id}-preferences-title">${copy.preferencesTitle}</h4>
        <p id="${id}-priority-hint">${copy.preferencesHint}</p>
        <div class="mj-preference-options">
          ${preferences.map(([key, label]) => `
            <button type="button" class="mj-choice" aria-pressed="false" data-preference="${key}">${label}</button>
          `).join('')}
        </div>
      </div>
      <section class="mj-order" data-mj-order hidden aria-labelledby="${id}-order-title">
        <h4 id="${id}-order-title">${copy.orderTitle}</h4>
        <p><strong class="mj-rank-rule">${copy.rankRule}</strong> ${copy.orderHint}</p>
        <ol class="mj-rank-list" data-mj-rank-list role="list"></ol>
      </section>
      <div class="mj-picker-feedback">
        <p role="status" data-mj-progress></p>
        <p data-mj-more-preferences hidden>${copy.morePreferences}</p>
        <button type="button" class="mj-button mj-button--primary" data-mj-find-districts hidden disabled>
          ${copy.findDistricts}
        </button>
      </div>
    </div>`;
}

function rankMarkup(order) {
  return order.map((key, index) => `
    <li class="mj-rank" data-rank="${key}">
      <span class="mj-rank-name">
        <span class="mj-rank-number" aria-hidden="true">${index + 1}.</span>
        <span>${labels[key]}</span>
      </span>
      <span class="mj-rank-grip" data-rank-grip aria-hidden="true">
        <span class="mj-rank-hand">✋︎</span>
        <span>${copy.dragLabel}</span>
      </span>
      <button type="button" class="mj-rank-move" data-move="-1" aria-label="${copy.moveUp(labels[key])}"
              ${index === 0 ? 'disabled' : ''}>↑</button>
      <button type="button" class="mj-rank-move" data-move="1" aria-label="${copy.moveDown(labels[key])}"
              ${index === order.length - 1 ? 'disabled' : ''}>↓</button>
    </li>`).join('');
}

export function resultMarkup(results) {
  return results.map(({ id, name, reason, compromise, strong, conditional, weak, guide, photo }, index) => `
    <article class="mj-result" data-result="${id}">
      <header class="mj-district-heading">
        ${districtThumbnail(photo)}
        <div class="mj-district-name">
          <p class="mj-result-kind">${index === 0 ? copy.bestFit : copy.alternative}</p>
          <h4>${name}</h4>
        </div>
      </header>
      <p>${reason}</p>
      ${strong.length ? `<p><strong>${copy.fit}</strong> ${strong.map(key => labels[key]).join(' · ')}</p>` : ''}
      ${conditional.length ? `<p><strong>${copy.checkAtHotel}</strong> ${conditional.map(key => labels[key]).join(' · ')}</p>` : ''}
      ${weak.length ? `<p><strong>${copy.tradeoff}</strong> ${weak.map(key => labels[key]).join(' · ')}</p>` : ''}
      <p class="mj-result-note">${compromise}</p>
      <a class="mj-guide" href="${guide}">${copy.areaGuide}</a>
      <div class="mj-result-actions">
        <button type="button" class="mj-button" data-show-area="${id}" aria-pressed="false">${copy.showArea}</button>
      </div>
      ${districtActionMarkup(id)}
    </article>`).join('');
}

export function mountPriorityPicker(root, initialOrder, { onChange, onFindDistricts }) {
  const list = root.querySelector('[data-mj-rank-list]');
  const orderSection = root.querySelector('[data-mj-order]');
  const progress = root.querySelector('[data-mj-progress]');
  const more = root.querySelector('[data-mj-more-preferences]');
  const findDistricts = root.querySelector('[data-mj-find-districts]');
  const choices = [...root.querySelectorAll('[data-preference]')];
  let order = validPreferences(initialOrder);
  let drag;

  function render() {
    choices.forEach(button => button.setAttribute('aria-pressed', String(order.includes(button.dataset.preference))));
    orderSection.hidden = !order.length;
    list.innerHTML = rankMarkup(order);
    progress.textContent = copy.preferenceProgress(order.length, minimumPreferences);
    const belowMinimum = order.length < minimumPreferences;
    more.hidden = findDistricts.hidden = findDistricts.disabled = belowMinimum;
    onChange(order);
  }

  function move(key, index, direction) {
    const from = order.indexOf(key);
    if (from < 0 || index < 0 || index >= order.length || from === index) return;
    order.splice(from, 1);
    order.splice(index, 0, key);
    render();
    if (direction) {
      const row = list.querySelector(`[data-rank="${key}"]`);
      const same = row.querySelector(`[data-move="${direction}"]:not(:disabled)`);
      (same || row.querySelector('[data-move]:not(:disabled)'))?.focus({ preventScroll: true });
    }
  }

  choices.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.preference;
    order = order.includes(key) ? order.filter(item => item !== key) : [...order, key];
    render();
  }));
  findDistricts.addEventListener('click', () => {
    if (order.length >= minimumPreferences) onFindDistricts(order);
  });

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-move]');
    if (!button) return;
    const key = button.closest('[data-rank]').dataset.rank;
    move(key, order.indexOf(key) + Number(button.dataset.move), button.dataset.move);
  });

  list.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || event.target.closest('button')) return;
    const row = event.target.closest('[data-rank]');
    if (!row || (event.pointerType !== 'mouse' && !event.target.closest('[data-rank-grip]'))) return;
    drag = {
      pointer: event.pointerId,
      row,
      start: event.clientY,
      grabOffset: event.clientY - row.getBoundingClientRect().top,
      target: null,
      moved: false,
    };
    list.setPointerCapture(event.pointerId);
  });

  function positionDrag(clientX, clientY) {
    const bounds = list.getBoundingClientRect();
    const pointerY = clientY - bounds.top;
    const rowY = Math.max(0, Math.min(pointerY - drag.grabOffset, bounds.height - drag.row.offsetHeight));
    drag.row.style.setProperty('--mj-drag-offset', `${rowY - drag.row.offsetTop}px`);
    drag.row.setAttribute('data-dragged', '');

    drag.target?.removeAttribute('data-drop-target');
    drag.target = null;
    if (clientX < bounds.left - 24 || clientX > bounds.right + 24) return;
    const rows = [...list.children];
    drag.target = rows.find(row => pointerY < row.offsetTop + row.offsetHeight) || rows.at(-1);
    if (drag.target && drag.target !== drag.row) {
      const direction = drag.target.offsetTop < drag.row.offsetTop ? 'before' : 'after';
      drag.target.setAttribute('data-drop-target', direction);
    }
  }

  function scrollDuringDrag() {
    drag.scrollFrame = null;
    const edge = 64;
    const top = drag.clientY - edge;
    const bottom = drag.clientY - (window.innerHeight - edge);
    const speed = top < 0 ? Math.max(-14, top / 4) : Math.min(14, Math.max(0, bottom / 4));
    if (!speed || !drag.target) return;
    const previous = window.scrollY;
    window.scrollBy({ top: speed, behavior: 'instant' });
    if (window.scrollY === previous) return;
    positionDrag(drag.clientX, drag.clientY);
    drag.scrollFrame = requestAnimationFrame(scrollDuringDrag);
  }

  list.addEventListener('pointermove', event => {
    if (drag?.pointer !== event.pointerId) return;
    if (!drag.moved && Math.abs(drag.start - event.clientY) < 6) return;
    drag.moved = true;
    drag.clientX = event.clientX;
    drag.clientY = event.clientY;
    positionDrag(event.clientX, event.clientY);
    if (drag.scrollFrame == null) drag.scrollFrame = requestAnimationFrame(scrollDuringDrag);
  });

  function clearDrag() {
    if (drag?.scrollFrame != null) cancelAnimationFrame(drag.scrollFrame);
    drag?.row.removeAttribute('data-dragged');
    drag?.row.style.removeProperty('--mj-drag-offset');
    drag?.target?.removeAttribute('data-drop-target');
    drag = null;
  }

  list.addEventListener('pointerup', event => {
    if (drag?.pointer !== event.pointerId) return;
    const source = drag.row.dataset.rank;
    const target = drag.target?.dataset.rank;
    clearDrag();
    if (target) move(source, order.indexOf(target));
  });
  function cancelDrag(event) {
    if (event.type === 'lostpointercapture' && event.target !== list) return;
    if (drag?.pointer === event.pointerId) clearDrag();
  }

  list.addEventListener('pointercancel', cancelDrag);
  list.addEventListener('lostpointercapture', cancelDrag);
  render();
}
