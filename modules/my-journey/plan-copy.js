import { sharedPlanData, shareCodePattern } from './share-data.js';
import { readJourneyDraft } from './draft-store.js';
import { restoreVariants } from './trip-variants.js';

export const sharedPlanCopyCode = hash => hash.startsWith('#my-journey-copy=') ? hash.slice(17) : null;

export function draftHasWork(draft) {
  return Boolean(restoreVariants(draft).length || draft.priorities?.length || draft.manualArea
    || draft.budgetTrip || Object.keys(draft.budgets || {}).length || draft.sharedJourney?.code);
}

export function receivedPlanDraft(plan, code) {
  const shared = sharedPlanData(plan);
  if (!shared || !shareCodePattern.test(code)) return null;
  const budgets = {};
  for (const variant of shared.variants) {
    if (variant.estimate) budgets[`${variant.area}:${variant.hotel}`] = {
      receivedEstimate: variant.estimate, input: { currency: variant.estimate.currency },
    };
  }
  const trip = shared.trip || shared.variants.find(variant => variant.estimate)?.estimate.input;
  const currencies = new Set(shared.variants.map(variant => variant.estimate?.currency).filter(Boolean));
  return {
    variants: shared.variants.map(({ area, hotel, priorities }) => ({ area, hotel, priorities })),
    priorities: shared.variants[0].priorities,
    budgets,
    ...(trip ? { budgetTrip: { ...trip, ...(currencies.size === 1 ? { currency: [...currencies][0] } : {}) } } : {}),
    copiedFrom: { code, receivedAt: new Date().toISOString() },
  };
}

export function saveReceivedPlan(storage, keys, plan, code) {
  try {
    const current = readJourneyDraft(storage, keys);
    if (draftHasWork(current)) return 'conflict';
    const draft = receivedPlanDraft(plan, code);
    if (!draft) return 'invalid';
    storage.setItem(keys[0], JSON.stringify(draft));
    return 'saved';
  } catch {
    return 'unavailable';
  }
}
