export function journeyDraftKeys(pathname, id) {
  const directory = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  // Prefer the shared key, then try the exact address and earlier URL aliases.
  const paths = new Set([directory, pathname, directory.slice(0, -1), directory + 'index.html']);
  return [...paths].map(path => `trlk:journey:draft:v1:${path}:${id}`);
}

export function readJourneyDraft(storage, keys) {
  let draftWithoutPlan;
  for (const key of keys) {
    const raw = storage.getItem(key);
    if (!raw) continue;
    try {
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== 'object' || Array.isArray(draft)) continue;
      if (Array.isArray(draft.variants)) return { ...draft, ...draftWithoutPlan, variants: draft.variants };
      if (typeof draft.area === 'string' && draft.area) {
        return { ...draft, ...draftWithoutPlan, area: draft.area, hotel: draft.hotel };
      }
      draftWithoutPlan ??= draft;
    } catch {
      // An invalid entry can have a valid draft at another URL alias.
    }
  }
  return draftWithoutPlan || {};
}
