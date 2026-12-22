import { getDistrict, mexicoDistricts } from './mexico-districts.js';
import { copy, language } from './locale.js';

function boundsFor(points) {
  const longitudes = points.map(([longitude]) => longitude);
  const latitudes = points.map(([, latitude]) => latitude);
  return [
    [Math.min(...longitudes), Math.min(...latitudes)],
    [Math.max(...longitudes), Math.max(...latitudes)],
  ];
}

const bounds = boundsFor(mexicoDistricts.map(district => district.point));
const regionCenter = bounds[0].map((edge, index) => (edge + bounds[1][index]) / 2);
const defaultStyle = 'https://tiles.openfreemap.org/styles/liberty';
const mapLocale = {
  'Map.Title': 'Карта районов',
  'NavigationControl.ZoomIn': 'Увеличить',
  'NavigationControl.ZoomOut': 'Уменьшить',
  'AttributionControl.ToggleAttribution': 'Источники карты',
  'CooperativeGesturesHandler.WindowsHelpText': 'Для масштаба удерживайте Ctrl и прокручивайте колесо мыши',
  'CooperativeGesturesHandler.MacHelpText': 'Для масштаба удерживайте ⌘ и прокручивайте колесо мыши',
  'CooperativeGesturesHandler.MobileHelpText': 'Перемещайте карту двумя пальцами',
};

export function createTripMap(panel) {
  const view = panel.querySelector('[data-mj-map-viewport]');
  const overview = panel.querySelector('[data-mj-map-overview]');
  const world = panel.querySelector('[data-mj-map-world]');
  const link = panel.querySelector('[data-mj-map-link]');
  let map, area, hotel, deadline;
  let markers = [];
  let alternatives = [];
  let followSelection = true;
  let worldView = false;

  function frame() {
    if (worldView) {
      map.jumpTo({ center: [0, 20], zoom: 1 });
      return;
    }
    const point = followSelection ? hotel?.point || getDistrict(area)?.point : null;
    if (point) {
      map.jumpTo({ center: point, zoom: hotel ? 15 : 11 });
      return;
    }

    const points = [area, ...alternatives].map(id => getDistrict(id)?.point).filter(Boolean);
    if (points.length > 1) {
      map.fitBounds(boundsFor(points), { padding: 44, duration: 0, maxZoom: 11 });
      return;
    }
    map.fitBounds(bounds, { padding: 28, duration: 0 });
  }

  function removeMarkers() {
    markers.forEach(marker => marker.remove());
    markers = [];
  }

  function drawMarkers() {
    removeMarkers();
    for (const id of [area, ...alternatives]) {
      const point = getDistrict(id)?.point;
      if (!point || (hotel && id === area)) continue;
      const pin = document.createElement('span');
      pin.className = id === area ? 'mj-map-pin' : 'mj-map-pin mj-map-pin--alternative';
      pin.setAttribute('aria-hidden', 'true');
      markers.push(new window.maplibregl.Marker({ element: pin }).setLngLat(point).addTo(map));
    }
    if (hotel?.point) {
      const pin = document.createElement('span');
      pin.className = 'mj-map-pin mj-map-pin--hotel';
      pin.title = hotel.name;
      pin.setAttribute('aria-hidden', 'true');
      markers.push(new window.maplibregl.Marker({ element: pin }).setLngLat(hotel.point).addTo(map));
    }
  }

  function setWorld(value) {
    worldView = value;
    world.textContent = value ? copy.backFromWorld : copy.worldMap;
    world.setAttribute('aria-pressed', String(value));
  }

  function showUnavailable() {
    clearTimeout(deadline);
    panel.dataset.mapState = 'unavailable';
    overview.hidden = true;
    world.hidden = true;
    removeMarkers();
    map?.remove();
    map = null;
  }

  function open() {
    if (!view.getClientRects().length) return;
    if (map) {
      map.resize();
      return;
    }
    const library = window.maplibregl;
    if (!library?.Map) {
      showUnavailable();
      return;
    }
    panel.dataset.mapState = 'loading';
    try {
      map = new library.Map({
        container: view,
        style: window.MAP_LAB_CONFIG?.styleUrl || defaultStyle,
        center: regionCenter,
        zoom: 7.5,
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        ...(language === 'ru' ? { locale: mapLocale } : {}),
      });
      map.touchZoomRotate.disableRotation();
      map.addControl(new library.NavigationControl({ showCompass: false }), 'top-right');
      drawMarkers();
      frame();

      deadline = setTimeout(showUnavailable, 12_000);
      map.once('load', () => {
        clearTimeout(deadline);
        panel.dataset.mapState = 'ready';
        overview.hidden = false;
        world.hidden = false;
      });
    } catch {
      showUnavailable();
    }
  }

  function select(value, otherAreas = [], selectedHotel) {
    if (value === area && selectedHotel === hotel && otherAreas.join(',') === alternatives.join(',')) return;
    area = value;
    alternatives = otherAreas;
    hotel = selectedHotel;
    setWorld(false);
    followSelection = Boolean(hotel) || !alternatives.length;
    const point = hotel?.point || getDistrict(area)?.point;
    const [lon, lat] = point || regionCenter;
    const zoom = hotel ? 15 : point ? 11 : 8;
    link.href = `https://www.openstreetmap.org/#map=${zoom}/${lat}/${lon}`;
    if (!map) return;
    if (view.getClientRects().length) map.resize();
    drawMarkers();
    frame();
  }

  function focus() {
    setWorld(false);
    followSelection = true;
    if (map) frame();
  }

  overview.addEventListener('click', () => {
    setWorld(false);
    followSelection = false;
    if (map) frame();
  });
  world.addEventListener('click', () => {
    setWorld(!worldView);
    if (map) frame();
  });

  return { open, select, focus };
}
