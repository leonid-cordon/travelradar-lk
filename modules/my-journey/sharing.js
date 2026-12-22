import { journeyPlanEndpoint, shareCodePattern, shareDraftData, sharedPlanAnchor } from './share-data.js';
import { copy, intlLocale, language } from './locale.js';

const words = copy.sharing;
const dateFormat = new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long' });
const token = size => Array.from(crypto.getRandomValues(new Uint8Array(size)), value => value.toString(16).padStart(2, '0')).join('');
const urlFor = code => `${location.origin}/${language}/mexico/${sharedPlanAnchor(code)}`;

async function failureCode(response) {
  const body = await response.json().catch(() => null);
  if (response.status === 503 && body?.error === 'storage-not-configured') return body.error;
  if (response.status === 404 && body?.error === 'not-found') return body.error;
  return String(response.status);
}

export function mountSharing(container, draft, save, getVariants) {
  container.innerHTML = `
    <div class="mj-share-heading">
      <button type="button" class="mj-button mj-button--primary" data-mj-share-publish>${words.publish}</button>
      <p>${words.intro}</p>
    </div>
    <div class="mj-share-link" data-mj-share-link hidden>
      <label>${words.link} <input type="url" readonly data-mj-share-url></label>
      <div class="mj-share-actions">
        <button type="button" class="mj-button" data-mj-share-copy>${words.copy}</button>
        <a data-mj-share-preview target="_blank" rel="noopener noreferrer">${words.preview}</a>
        <button type="button" class="mj-plan-remove" data-mj-share-revoke>${words.revoke}</button>
      </div>
      <p data-mj-share-expiry></p>
    </div>
    <button type="button" class="mj-button" data-mj-share-refresh hidden>${words.refresh}</button>
    <p class="mj-share-status" role="status" data-mj-share-status></p>`;
  const find = key => container.querySelector(`[data-mj-share-${key}]`);
  const publish = find('publish');
  const box = find('link');
  const linkInput = find('url');
  const preview = find('preview');
  const revoke = find('revoke');
  const refresh = find('refresh');
  const expiry = find('expiry');
  const status = find('status');
  let busy = false;
  let conflict = false;

  function render() {
    const shared = draft.sharedJourney;
    const hasLink = typeof shared?.code === 'string' && shareCodePattern.test(shared.code);
    container.hidden = !getVariants().length && !hasLink;
    box.hidden = !hasLink;
    publish.disabled = busy || conflict || !getVariants().length;
    revoke.disabled = busy || conflict;
    refresh.hidden = !conflict;
    refresh.disabled = busy;
    publish.textContent = hasLink ? words.update : words.publish;
    if (hasLink) {
      linkInput.value = preview.href = urlFor(shared.code);
      const date = new Date(shared.expiresAt);
      expiry.textContent = Number.isFinite(date.getTime()) ? words.expiry(dateFormat.format(date)) : '';
      const changed = shared.publishedPlan && JSON.stringify(shared.publishedPlan) !== JSON.stringify(shareDraftData(draft, getVariants()));
      if (!busy && !conflict && changed) status.textContent = words.readyChanged;
      else if (!busy && !changed && status.textContent === words.readyChanged) status.textContent = words.ready;
    }
  }

  async function write(method, shared, body) {
    const response = await fetch(journeyPlanEndpoint(shared?.code), {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${draft.shareOwner}` },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(await failureCode(response));
    const next = await response.json();
    if (typeof next.code !== 'string' || !shareCodePattern.test(next.code) || !Number.isSafeInteger(next.revision)) throw new Error('response');
    return next;
  }

  function failure(error) {
    if (['storage-not-configured', '404', '405'].includes(error.message) && ['127.0.0.1', 'localhost'].includes(location.hostname)) {
      status.textContent = words.localUnavailable;
    } else if (error.message === '409') {
      conflict = true;
      status.textContent = words.conflict;
    } else if (error.message === 'not-found' && draft.sharedJourney) {
      save({ sharedJourney: null, sharePending: null });
      status.textContent = words.expired;
    } else if (error.message === '400') {
      status.textContent = words.invalid;
    } else if (error.message === '403') {
      status.textContent = words.forbidden;
    } else {
      status.textContent = words.unavailable(/^\d{3}$/.test(error.message) ? error.message : '');
    }
  }

  publish.addEventListener('click', async () => {
    if (busy || conflict) return;
    const plan = shareDraftData(draft, getVariants());
    if (!plan) return;
    busy = true;
    status.textContent = words.saving;
    render();
    try {
      const shared = draft.sharedJourney;
      const pending = shared ? null : draft.sharePending || { creationId: token(16), plan };
      if (!draft.shareOwner || pending) save({ shareOwner: draft.shareOwner || token(32), sharePending: pending });
      const next = await write(shared ? 'PUT' : 'POST', shared, shared ? { revision: shared.revision, plan } : pending);
      const stored = save({ sharedJourney: { ...next, publishedPlan: shared ? plan : pending.plan }, sharePending: null });
      const changed = JSON.stringify(shared ? plan : pending.plan) !== JSON.stringify(shareDraftData(draft, getVariants()));
      status.textContent = changed ? words.readyChanged : stored ? words.ready : words.readyUnsaved;
    } catch (error) {
      failure(error);
    } finally {
      busy = false;
      render();
    }
  });

  find('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(linkInput.value);
      status.textContent = words.copied;
    } catch {
      linkInput.select();
      status.textContent = words.selected;
    }
  });

  revoke.addEventListener('click', async () => {
    if (busy || conflict || !draft.sharedJourney || !window.confirm(words.confirmRevoke)) return;
    busy = true;
    status.textContent = words.revoking;
    render();
    try {
      await write('DELETE', draft.sharedJourney, { revision: draft.sharedJourney.revision });
      save({ sharedJourney: null, sharePending: null });
      status.textContent = words.revoked;
    } catch (error) {
      failure(error);
    } finally {
      busy = false;
      render();
    }
  });

  refresh.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    render();
    try {
      const shared = draft.sharedJourney;
      if (!shared) {
        save({ sharePending: null });
        status.textContent = words.newLink;
      } else {
        const response = await fetch(journeyPlanEndpoint(shared.code));
        if (!response.ok) throw new Error(await failureCode(response));
        const { code, revision, expiresAt, plan } = await response.json();
        if (code !== shared.code || !Number.isSafeInteger(revision)) throw new Error('response');
        save({ sharedJourney: { code, revision, expiresAt, publishedPlan: plan } });
        status.textContent = words.checked;
      }
      conflict = false;
    } catch (error) {
      failure(error);
      if (error.message === 'not-found') conflict = false;
    } finally {
      busy = false;
      render();
    }
  });

  return render;
}
