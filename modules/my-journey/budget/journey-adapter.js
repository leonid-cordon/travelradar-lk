/* Host boundary for a real MY JOURNEY integration.
 * Requires the public TravelRadarBudget bundle. No server, auto-save, analytics
 * or local-storage policy is hidden here. The tested local host is src/demo.js.
 */
(function (global) {
  'use strict';
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function createJourneyBudgetAdapter({ element, language = 'en', ratesUrl, lodgingData, host, destination = global.TravelRadarBudget.mexicoConfig }) {
    if (!element || !host || typeof host.onDraft !== 'function' || typeof host.onAttach !== 'function') {
      throw new TypeError('An element and explicit host.onDraft/host.onAttach callbacks are required.');
    }
    let calculator = null, active = null, generation = 0;
    function draft() {
      if (!calculator || !active) return;
      host.onDraft({ variantId: active.id, baseRevision: active.revision, input: calculator.getInput() });
    }
    function close() {
      draft();
      host.onReturn?.({ variantId: active?.id || null });
    }
    function openVariant(variant) {
      if (!variant || typeof variant.id !== 'string' || !variant.id || !Object.prototype.hasOwnProperty.call(variant, 'revision')) {
        throw new TypeError('Pass the active variant ID and its explicitly read revision (null for a new variant).');
      }
      draft();
      calculator?.destroy();
      const token = ++generation;
      active = { id: variant.id, revision: variant.revision, snapshot: clone(variant.snapshot || null) };
      const initialValues = clone(variant.draft?.input || variant.input || {});
      calculator = global.TravelRadarBudget.mount(element, {
        language, context: 'journey', destination,
        initialValues, comparison: active.snapshot,
        dataMode: lodgingData?.scope === 'internal-preview' ? 'preview' : 'public', lodgingData,
        ...(ratesUrl ? { ratesUrl } : {}),
        onDraftChange(input) {
          if (token !== generation) return;
          host.onDraft({ variantId: active.id, baseRevision: active.revision, input: clone(input) });
        },
        async onCommit(snapshot) {
          const checked = global.TravelRadarBudget.validateSnapshot(snapshot);
          if (!checked.valid || checked.legacy || token !== generation) {
            host.onError?.({ code: 'snapshot-invalid', variantId: variant.id });
            return;
          }
          const proposal = { variantId: active.id, expectedRevision: active.revision, snapshot: clone(checked.snapshot) };
          // Replacing an attached estimate is a host decision. It may show its
          // own comparison dialog; declining leaves both the old snapshot and draft.
          if (active.snapshot) {
            if (typeof host.confirmReplacement !== 'function') {
              host.onError?.({ code: 'replacement-confirmation-required', variantId: active.id });
              return;
            }
            const accepted = await host.confirmReplacement({ ...proposal, previous: clone(active.snapshot) });
            if (!accepted || token !== generation) return;
          }
          // Attachment is not persistence. The host's separate Save action must
          // atomically compare expectedRevision; a conflict preserves the draft.
          host.onAttach(proposal);
          active.snapshot = clone(proposal.snapshot);
        },
        onBack: close
      });
      calculator.focus();
      return calculator;
    }
    return {
      openVariant, close,
      getCalculator: () => calculator,
      getVariant: () => clone(active),
      acknowledgeSaved({ variantId, revision }) {
        if (!active || active.id !== variantId) return false;
        active.revision = revision;
        return true;
      },
      setLanguage(value) { language = value; calculator?.setLanguage(value); },
      destroy() { draft(); generation++; calculator?.destroy(); calculator = null; active = null; }
    };
  }
  global.TravelRadarJourneyAdapter = { create: createJourneyBudgetAdapter };
})(window);
