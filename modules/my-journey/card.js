import { copy } from './locale.js';
import { createTripMap } from './mexico-map.js';
import { getDistrict, mexicoDistrictGroups, mexicoDistricts } from './mexico-districts.js';
import { mountPriorityPicker, priorityPickerMarkup, resultMarkup } from './priority-picker.js';
import { districtActionMarkup } from './hotel-options.js';
import { getHotel } from './mexico-hotels.js';
import { hotelPartnerMarkup } from './mexico-hotel-partners.js';
import { hotelPhotoCredit, hotelSiteLink } from './hotel-media.js';
import { recommendDistricts } from './mexico-recommendations.js';
import { restoreVariants, sameVariant, tripVariant, variantLimit } from './trip-variants.js';
import { journeyDraftKeys, readJourneyDraft } from './draft-store.js';
import { entryPreviewMarkup, hotelDisplayMarkup, hotelPreviewMarkup, savedPlanMarkup, savedVariantCheck } from './saved-plan-view.js';
import { helpContentMarkup } from './help-view.js';
import { mountJourneyBudget } from './budget.js';
import { mountSharing } from './sharing.js';
import { sharedPlanCode } from './share-data.js';
import { mountSharedPlan } from './shared-plan.js';
import { sharedPlanCopyCode } from './plan-copy.js';
import { planComparisonMarkup } from './plan-comparison.js';
import { accessMarkup } from './access-view.js';

function districtOptions() {
  return mexicoDistrictGroups.map(([group, label]) => {
    const options = mexicoDistricts.filter(district => district.group === group)
      .map(({ id, name }) => `<option value="${id}">${name}</option>`).join('');
    return `<optgroup label="${label}">${options}</optgroup>`;
  }).join('');
}

function mount(root) {
  const id = root.id;
  const draftKeys = journeyDraftKeys(location.pathname, id);
  root.innerHTML = `
    <details class="mj-details">
      <summary class="mj-entry" aria-labelledby="${id}-entry-title" aria-describedby="${id}-entry-lead">
        <span class="mj-entry-main">
          <span class="mj-entry-copy">
            <strong class="mj-entry-title" id="${id}-entry-title">${copy.start}</strong>
            <span class="mj-entry-lead" id="${id}-entry-lead">${copy.lead}</span>
          </span>
          <span class="mj-entry-action" aria-hidden="true">
            <span class="mj-entry-open">${copy.openPlan}</span>
          </span>
        </span>
        <span class="mj-entry-preview" aria-hidden="true"></span>
      </summary>
      <section class="mj-panel" id="${id}-panel" aria-labelledby="${id}-title">
        <header class="mj-stage-bar">
          <div class="mj-stage-heading">
            <h3 id="${id}-title">${copy.start}</h3>
            <div class="mj-stage-context">
              <span class="mj-stage-progress" data-mj-stage-progress></span>
              <span class="mj-stage-name" id="${id}-stage" data-mj-stage-title tabindex="-1">${copy.title}</span>
            </div>
          </div>
          <nav class="mj-stage-actions" aria-label="${copy.journeyNavigation}">
            <button type="button" data-mj-direct>${copy.knownArea}</button>
            <button type="button" data-mj-guided hidden>${copy.backToPreferences}</button>
            <button type="button" data-mj-choose-districts hidden>${copy.backToOptions}</button>
            <button type="button" class="mj-stage-plan" data-mj-open-plan hidden>${copy.myPlan}</button>
            <button type="button" class="mj-stage-help" data-mj-help aria-expanded="false" aria-controls="${id}-help">${copy.help}</button>
            <button type="button" class="mj-stage-collapse" data-mj-collapse aria-expanded="true" aria-controls="${id}-panel">${copy.closePlan}</button>
          </nav>
          <section class="mj-help-panel" id="${id}-help" aria-labelledby="${id}-help-title" hidden>
            <div class="mj-help-heading">
              <h4 id="${id}-help-title" data-mj-help-title tabindex="-1"></h4>
              <button type="button" class="mj-help-close" data-mj-help-close aria-label="${copy.closeHelp}">×</button>
            </div>
            <div class="mj-help-body" data-mj-help-body></div>
          </section>
        </header>
        <div class="mj-workspace">
          ${priorityPickerMarkup(id)}
          <div data-mj-sharing-area hidden>
            <section class="mj-sharing" data-mj-sharing aria-label="${copy.shareLabel}"></section>
          </div>
          <div class="mj-view-switch" role="group" aria-label="${copy.tripView}" hidden>
            <button type="button" data-mj-view="plan" aria-pressed="true">${copy.planView}</button>
            <button type="button" data-mj-view="map" aria-pressed="false">${copy.mapView}</button>
          </div>
          <div class="mj-comparison" data-mj-comparison hidden></div>
          <div class="mj-layout" data-view="plan" hidden>
            <div class="mj-plan">
              <section class="mj-results" data-mj-results hidden aria-labelledby="${id}-stage">
                <p class="mj-results-count" data-mj-results-count></p>
                <p class="mj-results-hint">${copy.resultsSaveHint}</p>
                <div class="mj-result-list" data-mj-result-list></div>
              </section>
              <div class="mj-direct" data-mj-manual hidden>
                <p class="mj-variant-summary">${copy.optionsHint}</p>
                <div class="mj-fields">
                  <label>${copy.area}
                    <select name="area" data-mj-saved-area>
                      <option value="">${copy.chooseArea}</option>
                      ${districtOptions()}
                    </select>
                  </label>
                </div>
                <div data-mj-manual-variant></div>
                <div class="mj-links" data-mj-area-links hidden>
                  <a href="${root.dataset.hotelLink}">${copy.hotelLink}</a>
                  <a href="${root.dataset.transferLink}">${copy.transferLink}</a>
                </div>
              </div>
              <section class="mj-saved-plan" data-mj-plan hidden aria-labelledby="${id}-stage">
                <p class="mj-variant-summary">${copy.optionsHint}</p>
                <p class="mj-copy-note" data-mj-copy-note hidden>${copy.shared.copiedPlan}</p>
                <div class="mj-result-list" data-mj-plan-list></div>
              </section>
            </div>
            <aside class="mj-map" data-map-state="loading" aria-labelledby="${id}-map-title">
              <div class="mj-map-header">
                <h4 id="${id}-map-title" data-mj-map-title tabindex="-1">${copy.mapTitle}</h4>
                <div class="mj-map-controls">
                  <button type="button" class="mj-map-overview" data-mj-map-overview hidden>${copy.mapOverview}</button>
                  <button type="button" class="mj-map-overview" data-mj-map-world aria-pressed="false" hidden>${copy.worldMap}</button>
                </div>
              </div>
              <div class="mj-map-frame">
                <div class="mj-map-viewport" data-mj-map-viewport></div>
                <div class="mj-map-feedback">
                  <p class="mj-map-loading" role="status">${copy.mapLoading}</p>
                  <div class="mj-map-fallback">
                    <p>${copy.mapUnavailable}</p>
                    <a data-mj-map-link target="_blank" rel="noopener noreferrer">${copy.mapLink}</a>
                  </div>
                </div>
              </div>
              <p class="mj-map-caption" data-mj-area></p>
              <div data-mj-access></div>
            </aside>
          </div>
          <div class="mj-plan-note" data-mj-plan-note hidden>
            <p class="mj-draft" data-mj-draft>${copy.draftHint}</p>
            <p class="mj-variant-feedback" data-mj-plan-status role="status"></p>
          </div>
        </div>
      </section>
    </details>`;

  const details = root.querySelector('details');
  const entry = root.querySelector('summary');
  const entryLead = root.querySelector('.mj-entry-lead');
  const entryOpen = root.querySelector('.mj-entry-open');
  const entryPreview = root.querySelector('.mj-entry-preview');
  const panel = root.querySelector('.mj-panel');
  const stageBar = root.querySelector('.mj-stage-bar');
  const helpPanel = root.querySelector('.mj-help-panel');
  const helpButton = root.querySelector('[data-mj-help]');
  const helpTitle = root.querySelector('[data-mj-help-title]');
  const helpBody = root.querySelector('[data-mj-help-body]');
  const helpClose = root.querySelector('[data-mj-help-close]');
  const stageTitle = root.querySelector('[data-mj-stage-title]');
  const collapseButton = root.querySelector('[data-mj-collapse]');
  const stageProgress = root.querySelector('[data-mj-stage-progress]');
  const directButton = root.querySelector('[data-mj-direct]');
  const guidedButton = root.querySelector('[data-mj-guided]');
  const planButton = root.querySelector('[data-mj-open-plan]');
  const chooseDistricts = root.querySelector('[data-mj-choose-districts]');
  const picker = root.querySelector('[data-mj-picker]');
  const manual = root.querySelector('[data-mj-manual]');
  const manualVariant = root.querySelector('[data-mj-manual-variant]');
  const areaSelect = root.querySelector('[data-mj-saved-area]');
  const draftHint = root.querySelector('[data-mj-draft]');
  const areaLinks = root.querySelector('[data-mj-area-links]');
  const resultsPanel = root.querySelector('[data-mj-results]');
  const resultCount = root.querySelector('[data-mj-results-count]');
  const resultList = root.querySelector('[data-mj-result-list]');
  const plan = root.querySelector('[data-mj-plan]');
  const planNote = root.querySelector('[data-mj-plan-note]');
  const sharingArea = root.querySelector('[data-mj-sharing-area]');
  const planList = root.querySelector('[data-mj-plan-list]');
  const planStatus = root.querySelector('[data-mj-plan-status]');
  const layout = root.querySelector('.mj-layout');
  const viewSwitch = root.querySelector('.mj-view-switch');
  const viewButtons = [...viewSwitch.querySelectorAll('[data-mj-view]')];
  const mapPanel = root.querySelector('.mj-map');
  const mapTitle = root.querySelector('[data-mj-map-title]');
  const mapOverview = root.querySelector('[data-mj-map-overview]');
  const mapCaption = root.querySelector('[data-mj-area]');
  const tripMap = createTripMap(mapPanel);
  const mobile = window.matchMedia('(max-width: 760px)');
  const mouseHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  let draft = {};
  try {
    draft = readJourneyDraft(sessionStorage, draftKeys);
  } catch {
    draftHint.textContent = copy.draftUnavailable;
  }

  let variants = restoreVariants(draft);
  let entryVariants;
  let mode = 'guided';
  let browseMode = 'guided';
  let preferenceOrder = [];
  let results = [];
  let resultOrder = [];
  let activeResult = '';
  let activeSavedArea = '';
  let activeSavedHotel = '';
  let mapReturnButton;
  let placePreview;
  let focusOnOpen = false;
  let ready = false;
  areaSelect.value = tripVariant(draft.manualArea ?? draft.area)?.area || '';
  const budget = mountJourneyBudget(root, draft, save, () => variants);
  const renderSharing = mountSharing(root.querySelector('[data-mj-sharing]'), draft, changes => {
    const stored = save(changes);
    if (Object.hasOwn(changes, 'sharedJourney')) syncPlanNavigation();
    return stored;
  }, () => variants);

  function save(changes) {
    Object.assign(draft, changes);
    let stored = true;
    try {
      sessionStorage.setItem(draftKeys[0], JSON.stringify(draft));
    } catch {
      draftHint.textContent = copy.draftUnavailable;
      stored = false;
    }
    if (['variants', 'budgets', 'budgetTrip'].some(key => Object.hasOwn(changes, key))) renderSharing();
    return stored;
  }

  function showMap() {
    if (details.open && !mapPanel.hidden && (!mobile.matches || layout.dataset.view === 'map')) tripMap.open();
  }

  function setView(view) {
    layout.dataset.view = view;
    viewButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mjView === view)));
    showMap();
  }

  function syncPlanNavigation() {
    const savedDistricts = new Set(variants.map(variant => variant.area)).size;
    const showingPlan = mode === 'plan';
    const hasSharedPlan = Boolean(draft.sharedJourney?.code);
    entryLead.textContent = savedDistricts ? copy.resumePlan(savedDistricts) : hasSharedPlan ? copy.sharedPlanLead : copy.lead;
    entryOpen.textContent = savedDistricts || hasSharedPlan ? copy.openSavedPlan : copy.openPlan;
    const planLabel = savedDistricts ? copy.myPlanCount(savedDistricts) : copy.myPlan;
    const hubLink = document.querySelector(`.country-nav-item[href="#${id}"]`);
    if (hubLink) { hubLink.textContent = savedDistricts ? copy.myPlan : copy.hubEntry; hubLink.title = copy.start; }
    planButton.textContent = planLabel;
    planButton.hidden = showingPlan || (!savedDistricts && !hasSharedPlan);
    chooseDistricts.hidden = !showingPlan;
    if (showingPlan) stageTitle.textContent = planLabel;
    if (entryVariants !== variants) {
      entryPreview.innerHTML = entryPreviewMarkup(variants);
      entryVariants = variants;
    }
  }

  function variantLabel(variant) {
    const hotel = getHotel(variant.area, variant.hotel);
    const name = getDistrict(variant.area).name;
    return hotel ? name + ' · ' + hotel.name : name;
  }

  function syncSaveButton(scope) {
    const saved = variants.some(item => item.area === scope.dataset.districtArea);
    const button = scope.querySelector('[data-save-district]');
    button.setAttribute('aria-disabled', String(saved));
    button.textContent = saved ? copy.districtSaved : copy.saveDistrict;
    scope.querySelector('[data-variant-feedback]').textContent = '';
    scope.querySelector('[data-mj-after-save]').hidden = true;
  }

  function renderResults() {
    resultList.innerHTML = resultMarkup(results);
    resultList.querySelectorAll('[data-district-area]').forEach(syncSaveButton);
  }

  function renderManual() {
    const area = areaSelect.value;
    manualVariant.innerHTML = area ? districtActionMarkup(area) : '';
    manualVariant.querySelectorAll('[data-district-area]').forEach(syncSaveButton);
  }

  function renderSavedPlan() {
    closePlacePreview();
    planList.innerHTML = savedPlanMarkup(variants, id + '-edit', preferenceOrder, draft);
    root.querySelector('[data-mj-copy-note]').hidden = !draft.copiedFrom;
    renderComparison();
    renderSharing();
  }

  function renderComparison() {
    const comparison = root.querySelector('[data-mj-comparison]');
    const open = comparison.querySelector('details')?.open || false;
    comparison.innerHTML = planComparisonMarkup(variants, draft);
    comparison.hidden = mode !== 'plan' || variants.length < 2;
    if (comparison.firstElementChild) comparison.firstElementChild.open = open;
  }
  root.addEventListener('mj:budget-change', () => { renderComparison(); updateLayout(); });
  root.querySelector('[data-mj-comparison]').addEventListener('click', event => {
    const link = event.target.closest('[data-mj-compare-open]');
    if (!link) return;
    const card = planList.children[Number(link.dataset.mjCompareOpen)];
    card?.scrollIntoView({ block: 'start', behavior: 'instant' });
    card?.querySelector('[data-mj-preview="district"]')?.focus({ preventScroll: true });
  });

  function closePlacePreview(restoreFocus = false) {
    if (!placePreview) return;
    const { heading, trigger, choice, photoPanel, mouse } = placePreview;
    placePreview = null;
    if (mouse) heading.dataset.mjPreviewKind = 'district';
    choice.setAttribute('aria-expanded', 'false');
    heading.querySelector('[data-mj-thumbnail]').setAttribute('aria-expanded', 'false');
    photoPanel.hidden = true;
    if (restoreFocus) {
      trigger.focus({ preventScroll: true });
      trigger.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  function showPlacePreview(trigger, event) {
    const heading = trigger.closest('.mj-plan-heading');
    const thumbnail = heading.querySelector('[data-mj-thumbnail]');
    const kind = trigger.dataset.mjPreview || heading.dataset.mjHoverKind || heading.dataset.mjPreviewKind;
    const choice = heading.querySelector(`[data-mj-preview="${kind}"]`);
    const alreadyOpen = placePreview?.trigger === trigger && placePreview.choice === choice;
    closePlacePreview();
    if (alreadyOpen) return;

    const photoPanel = heading.querySelector('.mj-place-photo');
    const photo = choice.dataset.mjPhoto;
    const editor = heading.closest('[data-result]').querySelector('[data-hotel-editor]');
    const variant = variants[editor?.dataset.hotelEditor];
    const hotel = kind === 'hotel' && variant ? getHotel(variant.area, variant.hotel) : null;
    const mouse = event.pointerType === 'mouse' || (!event.pointerType && event.detail > 0 && mouseHover.matches);
    placePreview = { heading, trigger, choice, photoPanel, mouse };
    delete heading.dataset.mjHoverKind;
    heading.dataset.mjPreviewKind = kind;
    choice.setAttribute('aria-expanded', 'true');
    thumbnail.setAttribute('aria-expanded', 'true');
    const image = photoPanel.querySelector('img');
    if (photo) {
      image.src = photo;
      image.alt = choice.querySelector('strong').textContent;
    } else {
      image.removeAttribute('src');
      image.alt = '';
    }
    image.hidden = !photo;
    const empty = photoPanel.querySelector('[data-mj-photo-empty]');
    const chooseHotel = choice.hasAttribute('data-mj-hotel-pending');
    empty.hidden = Boolean(photo);
    empty.querySelector('[data-mj-photo-caption]').textContent = chooseHotel ? copy.hotelPending : copy.hotelPhotoPending;
    empty.querySelector('[data-mj-photo-choose-hotel]').hidden = !chooseHotel;
    photoPanel.toggleAttribute('data-mj-photo-missing', !photo && Boolean(hotel));
    photoPanel.querySelector('[data-mj-photo-credit]').innerHTML = photo ? hotelPhotoCredit(hotel) : hotelSiteLink(hotel);
    photoPanel.dataset.side = 'below';
    photoPanel.hidden = false;
    if (mouse) {
      const { top, bottom } = heading.getBoundingClientRect();
      const below = window.innerHeight - bottom;
      const above = top - Math.max(0, stageBar.getBoundingClientRect().bottom);
      if (below < photoPanel.offsetHeight && above > below) photoPanel.dataset.side = 'above';
    } else {
      photoPanel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }

  function updateLayout() {
    const guided = mode === 'guided';
    const direct = mode === 'direct';
    const showingPlan = mode === 'plan';
    const showResults = mode === 'results';
    const area = direct ? areaSelect.value : showingPlan ? activeSavedArea : showResults ? activeResult : '';
    const mapVisible = Boolean(area);
    picker.hidden = !guided;
    directButton.hidden = !guided;
    guidedButton.hidden = !direct && !showResults;
    manual.hidden = !direct;
    planNote.hidden = plan.hidden = !showingPlan;
    sharingArea.hidden = !showingPlan;
    root.querySelector('[data-mj-comparison]').hidden = !showingPlan || variants.length < 2;
    resultsPanel.hidden = !showResults;
    layout.hidden = guided;
    mapPanel.hidden = viewSwitch.hidden = !mapVisible;
    layout.dataset.map = String(mapVisible);
    layout.dataset.stage = mode;
    layout.dataset.planSize = String(variants.length);
    areaLinks.hidden = !areaSelect.value;
    if (!showingPlan) stageTitle.textContent = guided ? copy.title : direct ? copy.directTitle : copy.resultsTitle;
    stageProgress.textContent = copy.journeyStep(guided ? 1 : showingPlan ? 3 : 2);
    viewButtons[0].textContent = showingPlan ? copy.myPlan : direct ? copy.directView : copy.planView;
    syncPlanNavigation();

    const compareAreas = showingPlan ? variants.map(variant => variant.area) : showResults ? results.map(result => result.id) : [];
    const others = [...new Set(compareAreas)].filter(id => id !== area);
    const hotel = showingPlan ? getHotel(area, activeSavedHotel) : null;
    tripMap.select(area, others, hotel);
    mapOverview.textContent = others.length ? (showingPlan ? copy.mapAll : copy.mapCompare) : copy.mapOverview;
    mapCaption.textContent = hotel ? copy.hotelMapLabel(hotel.name) : getDistrict(area)?.name || copy.mapHint;
    mapPanel.querySelector('[data-mj-access]').innerHTML = accessMarkup(area, hotel, draft.budgetTrip?.arrivalAirport);
    layout.querySelectorAll('[data-show-area]').forEach(button => {
      const selected = button.dataset.showArea === area;
      button.setAttribute('aria-pressed', String(selected && !hotel));
      button.closest('[data-result]').toggleAttribute('data-selected', selected);
    });
    planList.querySelectorAll('[data-show-hotel]').forEach(button => {
      const variant = variants[button.dataset.showHotel];
      button.setAttribute('aria-pressed', String(Boolean(hotel && variant.area === area && variant.hotel === hotel.id)));
    });
    showMap();
  }

  function switchMode(nextMode, focus = true) {
    closePlacePreview();
    closeHelp();
    budget.close();
    mode = nextMode;
    mapReturnButton = null;
    if (mode === 'direct') renderManual();
    if (mode === 'results') renderResults();
    if (mode === 'plan') {
      if (!variants.some(variant => variant.area === activeSavedArea)) activeSavedArea = variants[0]?.area || '';
      activeSavedHotel = '';
      planStatus.textContent = '';
      renderSavedPlan();
    }
    updateLayout();
    setView('plan');
    if (focus) {
      stageTitle.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function saveDistrict(scope) {
    const priorities = mode === 'results' ? preferenceOrder : [];
    const variant = tripVariant(scope.dataset.districtArea, '', priorities);
    if (!variant) return;
    const feedback = scope.querySelector('[data-variant-feedback]');
    if (variants.some(item => item.area === variant.area)) return;
    if (variants.length >= variantLimit) {
      feedback.textContent = copy.variantLimit(variantLimit);
      return;
    }
    variants = [...variants, variant];
    const stored = save({ variants });
    root.querySelectorAll('[data-district-area]').forEach(syncSaveButton);
    syncPlanNavigation();
    feedback.textContent = (stored ? copy.variantSaved : copy.savedInSession)(variantLabel(variant));
    scope.querySelector('[data-mj-keep-browsing]').textContent = mode === 'direct' ? copy.chooseAnotherArea : copy.keepComparing;
    scope.querySelector('[data-mj-after-save]').hidden = false;
  }

  function editHotel(input) {
    const editor = input.closest('[data-hotel-editor]');
    const index = Number(editor.dataset.hotelEditor);
    const current = variants[index];
    if (!current) return;
    const status = editor.querySelector('[data-hotel-edit-status]');
    const edited = tripVariant(current.area, input.value, current.priorities);
    if (sameVariant(current, edited)) return;
    if (variants.some((variant, position) => position !== index && sameVariant(variant, edited))) {
      const previous = [...editor.querySelectorAll('[data-hotel-choice]')].find(option => option.value === current.hotel);
      if (previous) previous.checked = true;
      status.textContent = copy.alreadySaved;
      return;
    }
    variants = variants.map((variant, position) => position === index ? edited : variant);
    const stored = save({ variants });
    const hotel = getHotel(edited.area, edited.hotel);
    const card = editor.closest('[data-result]');
    const heading = card.querySelector('.mj-plan-heading');
    if (placePreview?.heading === heading) closePlacePreview();
    heading.dataset.mjPreviewKind = 'district';
    delete heading.dataset.mjHoverKind;
    const previewId = card.querySelector('.mj-place-photo').id;
    card.querySelector('[data-mj-hotel-display]').innerHTML = hotelDisplayMarkup(hotel, previewId);
    card.querySelector('[data-mj-hotel-media]').innerHTML = hotelPreviewMarkup(hotel);
    card.querySelector('[data-mj-hotel-booking]').outerHTML = hotelPartnerMarkup(hotel?.id);
    card.querySelector('[data-show-hotel]').hidden = !hotel?.point;
    card.querySelector('[data-mj-plan-check]').textContent = savedVariantCheck(edited, hotel);
    editor.querySelector('[data-hotel-summary]').textContent = hotel ? copy.editHotel : copy.hotelOptions;
    budget.refreshCards();
    if (activeSavedHotel && activeSavedArea === edited.area && activeSavedHotel === current.hotel) {
      activeSavedHotel = hotel?.point ? hotel.id : '';
      updateLayout();
    }
    syncPlanNavigation();
    status.textContent = hotel ? copy.hotelChanged(hotel.name) : copy.hotelDeferred;
    if (!stored) status.textContent += ' ' + copy.draftUnavailable;
  }

  function removeVariant(index) {
    if (!variants[index]) return;
    const { area, hotel } = variants[index];
    const budgets = { ...draft.budgets };
    variants = variants.filter((_, position) => position !== index);
    // An older draft can contain separate stays in the same district.
    for (const key of Object.keys(budgets)) {
      if (key === `${area}:${hotel}` || (key.startsWith(`${area}:`) && !variants.some(variant => variant.area === area))) delete budgets[key];
    }
    save({ variants, budgets });
    if (!variants.some(variant => variant.area === activeSavedArea)) activeSavedArea = variants[0]?.area || '';
    renderSavedPlan();
    updateLayout();
    planStatus.textContent = copy.variantRemoved;
    const removeButtons = planList.querySelectorAll('[data-remove-variant]');
    const next = removeButtons[Math.min(index, removeButtons.length - 1)] || chooseDistricts;
    next.focus();
  }

  areaSelect.addEventListener('change', () => {
    save({ manualArea: areaSelect.value });
    renderManual();
    updateLayout();
  });
  directButton.addEventListener('click', () => switchMode('direct'));
  guidedButton.addEventListener('click', () => switchMode('guided'));

  planButton.addEventListener('click', () => {
    if (mode === 'plan' || (!variants.length && !draft.sharedJourney?.code)) return;
    browseMode = mode;
    switchMode('plan');
  });
  chooseDistricts.addEventListener('click', () => {
    if (mode === 'plan') switchMode(browseMode === 'results' ? 'results' : 'direct');
  });

  layout.addEventListener('change', event => {
    if (event.target.matches('[data-hotel-choice]:checked')) editHotel(event.target);
  });

  layout.addEventListener('click', event => {
    const savedHotel = event.target.closest('[data-mj-saved-hotel]');
    if (savedHotel) {
      const area = savedHotel.closest('[data-district-area]').dataset.districtArea;
      browseMode = mode;
      activeSavedArea = area;
      switchMode('plan', false);
      const card = [...planList.querySelectorAll('[data-result]')].find(item => item.dataset.result === area);
      const editor = card.querySelector('[data-hotel-editor]');
      editor.open = true;
      const summary = editor.querySelector('summary');
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
    if (event.target.closest('[data-mj-keep-browsing]')) {
      const next = mode === 'direct' ? areaSelect : resultList.querySelector('[data-save-district][aria-disabled="false"]');
      (next || guidedButton).focus();
      return;
    }
    const preview = event.target.closest('[data-mj-preview], [data-mj-thumbnail]');
    if (preview) {
      showPlacePreview(preview, event);
      return;
    }
    if (event.target.closest('[data-mj-photo-close]')) {
      closePlacePreview(true);
      return;
    }
    const chooseHotel = event.target.closest('[data-mj-photo-choose-hotel]');
    if (chooseHotel) {
      const editor = chooseHotel.closest('[data-result]').querySelector('[data-hotel-editor]');
      closePlacePreview();
      editor.open = true;
      const summary = editor.querySelector('summary');
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      return;
    }
    if (placePreview && !placePreview.heading.contains(event.target)) closePlacePreview();
    const saveButton = event.target.closest('[data-save-district]');
    if (saveButton) saveDistrict(saveButton.closest('[data-district-area]'));
    const remove = event.target.closest('[data-remove-variant]');
    if (remove) removeVariant(Number(remove.dataset.removeVariant));
    const show = event.target.closest('[data-show-area], [data-show-hotel]');
    if (show) {
      if (mode === 'plan') {
        const variant = variants[show.dataset.showHotel];
        activeSavedArea = variant?.area || show.dataset.showArea;
        activeSavedHotel = variant?.hotel || '';
      } else activeResult = show.dataset.showArea;
      updateLayout();
      tripMap.focus();
      if (mobile.matches) {
        mapReturnButton = show;
        setView('map');
      }
      mapTitle.focus();
    }
  });

  layout.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse') return;
    const row = event.target.closest('[data-mj-preview]');
    if (row) row.closest('.mj-plan-heading').dataset.mjHoverKind = row.dataset.mjPreview;
  });

  layout.addEventListener('pointerout', event => {
    if (event.pointerType !== 'mouse') return;
    const heading = event.target.closest('.mj-plan-heading');
    if (!heading || heading.contains(event.relatedTarget)) return;
    delete heading.dataset.mjHoverKind;
    if (placePreview?.mouse && placePreview.heading === heading) {
      closePlacePreview(placePreview.photoPanel.contains(document.activeElement));
    }
  });

  function closeHelp(restoreFocus = false) {
    if (helpPanel.hidden) return;
    helpPanel.hidden = true;
    helpButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus) helpButton.focus({ preventScroll: true });
  }

  helpButton.addEventListener('click', () => {
    if (!helpPanel.hidden) {
      closeHelp(true);
      return;
    }
    const { title, body } = helpContentMarkup(mode, results, resultOrder);
    helpTitle.textContent = title;
    helpBody.innerHTML = body;
    helpPanel.hidden = false;
    helpPanel.scrollTop = 0;
    helpButton.setAttribute('aria-expanded', 'true');
    helpTitle.focus({ preventScroll: true });
    helpPanel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
  helpClose.addEventListener('click', () => closeHelp(true));
  root.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.target.closest('dialog')) return;
    if (!helpPanel.hidden) {
      event.preventDefault();
      closeHelp(true);
    } else if (placePreview) {
      event.preventDefault();
      closePlacePreview(true);
    }
  });
  entry.addEventListener('click', () => { focusOnOpen = true; });
  collapseButton.addEventListener('click', () => {
    details.open = false;
    entry.focus({ preventScroll: true });
    root.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  details.addEventListener('toggle', () => {
    if (details.open) {
      if (focusOnOpen) {
        focusOnOpen = false;
        stageTitle.focus({ preventScroll: true });
        panel.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      showMap();
      return;
    }
    if (mode !== 'plan') browseMode = mode;
    switchMode(variants.length || draft.sharedJourney?.code ? 'plan' : 'guided', false);
  });
  mobile.addEventListener('change', showMap);
  viewButtons.forEach(button => button.addEventListener('click', () => {
    closePlacePreview();
    setView(button.dataset.mjView);
    if (button.dataset.mjView === 'plan' && mapReturnButton?.isConnected) mapReturnButton.focus();
  }));

  mountPriorityPicker(picker, draft.priorities, {
    onChange(order) {
      if (ready) save({ priorities: order });
      preferenceOrder = order;
    },
    onFindDistricts(order) {
      results = recommendDistricts(order);
      if (!results.length) return;
      resultOrder = [...order];
      activeResult = results[0].id;
      resultCount.textContent = copy.resultsCount(order.length);
      switchMode('results');
    },
  });
  ready = true;
  switchMode(variants.length || draft.sharedJourney?.code ? 'plan' : 'guided', false);

  const openFromHash = () => {
    if (location.hash !== '#' + id) return;
    details.open = true;
    root.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
}

const sharedCode = sharedPlanCode(location.hash);
const copyCode = sharedPlanCopyCode(location.hash);
document.querySelectorAll('[data-my-journey="mexico"]').forEach(root => {
  if (sharedCode === null && copyCode === null) mount(root);
  else mountSharedPlan(root, sharedCode ?? copyCode, { copyRequested: copyCode !== null });
});
window.addEventListener('hashchange', () => {
  const nextCode = sharedPlanCode(location.hash);
  const nextCopy = sharedPlanCopyCode(location.hash);
  if (nextCode !== sharedCode || nextCopy !== copyCode) location.reload();
});
