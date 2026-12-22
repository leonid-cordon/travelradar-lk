let catalogue;

export async function journeyLodgingProfiles(hotel, area) {
  catalogue ??= fetch(new URL('./budget/journey-lodging-2027.json', import.meta.url), {
    cache: 'no-cache', signal: AbortSignal.timeout(6000),
  })
    .then(response => {
      if (!response.ok) throw new Error('Lodging catalogue unavailable');
      return response.json();
    })
    .catch(() => { catalogue = undefined; return null; });
  const data = await catalogue;
  if (data?.schemaVersion !== 1 || !data.hotels || !data.areas) {
    catalogue = undefined;
    return [];
  }
  return [...(data.hotels[hotel?.id] || []), ...(data.areas[area] || [])]
    .filter(item => item?.stayProfile && Array.isArray(item.rates)
      && (!item.stayProfile.children || !(Number(hotel?.minimumAge) > 7)));
}
