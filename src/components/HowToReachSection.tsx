import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Building2,
  Clock,
  Crosshair,
  Landmark,
  LocateFixed,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Presentation,
  RotateCcw,
  ShoppingBag,
  Trees,
} from 'lucide-react';
import {
  ApproachRoadCorridor,
  buildGoogleMapsDirectionsUrl,
  EVENT_DESTINATION,
  FestivalConfig,
  IMAGES,
  KOLKATA_APPROACH_ROADS,
  LandmarkCategory,
  MUKHE_ROCHOK_DIRECTIONS_URL,
  NEW_TOWN_LANDMARKS,
  NewTownLandmark,
} from '../data/festivalData';
import { Reveal } from './EditorialPrimitives';

interface HowToReachSectionProps {
  config: FestivalConfig;
}

interface UserCoords {
  lat: number;
  lng: number;
  accuracy: number;
}

type ApproachFilter = 'overview' | 'landmarks' | ApproachRoadCorridor['id'];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getLandmarkMarkerSvg(category: LandmarkCategory): string {
  switch (category) {
    case 'monument':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    case 'mall':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
    case 'hotel':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></svg>`;
    case 'park':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/></svg>`;
    case 'convention':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>`;
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
  }
}

function getCategoryPinColors(landmark: NewTownLandmark): {
  bg: string;
  fg: string;
  ring: string;
} {
  if (landmark.id === 'biswa-bangla-gate') {
    return { bg: '#2A120E', fg: '#F5B838', ring: '#F5B838' };
  }
  switch (landmark.category) {
    case 'monument':
      return { bg: '#7A2E1D', fg: '#FFF8EC', ring: '#F5B838' };
    case 'mall':
      return { bg: '#1E0A08', fg: '#F5B838', ring: '#FFF8EC' };
    case 'hotel':
      return { bg: '#4E342E', fg: '#FFF8EC', ring: '#F5B838' };
    case 'park':
      return { bg: '#1F5132', fg: '#FFF8EC', ring: '#F5B838' };
    case 'convention':
      return { bg: '#5C261D', fg: '#F5B838', ring: '#FFF8EC' };
    default:
      return { bg: '#2A120E', fg: '#FFF8EC', ring: '#F5B838' };
  }
}

function renderLegendIcon(landmark: NewTownLandmark) {
  if (landmark.isMainEvent) {
    return <MapPin className="w-3.5 h-3.5 text-[#FFF8EC]" aria-hidden="true" />;
  }
  if (landmark.id === 'biswa-bangla-gate') {
    return <Landmark className="w-3.5 h-3.5 text-[#F5B838]" aria-hidden="true" />;
  }
  switch (landmark.category) {
    case 'monument':
      return <Clock className="w-3.5 h-3.5 text-[#FFF8EC]" aria-hidden="true" />;
    case 'mall':
      return <ShoppingBag className="w-3.5 h-3.5 text-[#F5B838]" aria-hidden="true" />;
    case 'hotel':
      return <Building2 className="w-3.5 h-3.5 text-[#FFF8EC]" aria-hidden="true" />;
    case 'park':
      return <Trees className="w-3.5 h-3.5 text-[#FFF8EC]" aria-hidden="true" />;
    case 'convention':
      return <Presentation className="w-3.5 h-3.5 text-[#F5B838]" aria-hidden="true" />;
    default:
      return <MapPin className="w-3.5 h-3.5 text-[#FFF8EC]" aria-hidden="true" />;
  }
}

export function HowToReachSection({ config }: HowToReachSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const routeLinesRef = useRef<Record<string, L.Polyline>>({});
  const userLayerRef = useRef<L.LayerGroup | null>(null);

  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('city-square-ground');
  const [activeApproach, setActiveApproach] = useState<ApproachFilter>('landmarks');
  const [userLocation, setUserLocation] = useState<UserCoords | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);

  const directDirectionsUrl = userLocation
    ? buildGoogleMapsDirectionsUrl({
        origin: `${userLocation.lat},${userLocation.lng}`,
        destination: `${EVENT_DESTINATION.address}`,
        travelMode: 'driving',
      })
    : MUKHE_ROCHOK_DIRECTIONS_URL;

  const landmarksBounds = useCallback(() => {
    return L.latLngBounds(NEW_TOWN_LANDMARKS.map((l) => [l.lat, l.lng] as [number, number]));
  }, []);

  const kolkataOverviewBounds = useCallback(() => {
    const allPoints: [number, number][] = [
      ...NEW_TOWN_LANDMARKS.map((l) => [l.lat, l.lng] as [number, number]),
      ...KOLKATA_APPROACH_ROADS.flatMap((r) => r.coordinates),
    ];
    return L.latLngBounds(allPoints);
  }, []);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [EVENT_DESTINATION.lat, EVENT_DESTINATION.lng],
      zoom: 14,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    mapInstanceRef.current = map;
    userLayerRef.current = L.layerGroup().addTo(map);

    // 1. Draw verified OSRM Kolkata approach road overlays converging on City Square Ground
    for (const road of KOLKATA_APPROACH_ROADS) {
      const polyline = L.polyline(road.coordinates, {
        color: road.color,
        weight: 4.5,
        opacity: 0.72,
        smoothFactor: 1.2,
      }).addTo(map);

      const routeMapsUrl = buildGoogleMapsDirectionsUrl({
        origin: `${road.originLabel}, West Bengal, India`,
        destination: EVENT_DESTINATION.address,
        travelMode: 'driving',
      });

      polyline.bindPopup(
        `
        <div style="width:236px;padding:12px;font-family:'Plus Jakarta Sans',sans-serif;background:#FFF8EC;border-radius:10px;">
          <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:${road.color};">${escapeHtml(road.zoneLabel)}</p>
          <p style="margin:3px 0 4px;font-family:'Fraunces',Georgia,serif;font-size:14px;font-weight:800;color:#1E0A08;line-height:1.2;">${escapeHtml(road.corridorName)}</p>
          <p style="margin:0 0 10px;font-size:11px;line-height:1.4;color:#2A120E;">Illustrative major approach road converging on City Square Ground.</p>
          <a href="${escapeHtml(routeMapsUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:5px;padding:7px 11px;background:${road.color};color:#FFF8EC;font-size:10.5px;font-weight:800;text-decoration:none;border-radius:6px;">
            Open Live Route in Google Maps ↗
          </a>
        </div>
        `,
        { className: 'mukhe-landmark-popup', maxWidth: 260 },
      );

      polyline.on('click', () => {
        setActiveApproach(road.id);
      });

      // Subtle origin dot for each approach corridor when zoomed out
      const startPt = road.coordinates[0];
      const originDot = L.circleMarker(startPt, {
        radius: 6,
        color: '#FFF8EC',
        weight: 2,
        fillColor: road.color,
        fillOpacity: 0.95,
      }).addTo(map);
      originDot.bindTooltip(road.originLabel, { direction: 'top', offset: [0, -6] });

      routeLinesRef.current[road.id] = polyline;
    }

    // 2. Render City Square Ground dominant Mukhe Rochok circular logo marker + 7 distinct smaller landmark pins
    for (const landmark of NEW_TOWN_LANDMARKS) {
      if (landmark.isMainEvent) {
        const iconHtml = `
          <div style="position:relative;width:76px;height:96px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;">
            <span class="mukhe-marker-pulse" style="position:absolute;bottom:2px;left:50%;width:42px;height:18px;margin-left:-21px;border-radius:9999px;border:2.5px solid #C51C1B;background:radial-gradient(circle,rgba(244,206,101,0.75) 0%,rgba(217,56,41,0.22) 70%,transparent 100%);pointer-events:none;"></span>
            <span style="position:absolute;bottom:5px;left:50%;width:24px;height:10px;margin-left:-12px;border-radius:9999px;background:rgba(32,26,25,0.42);filter:blur(2.5px);pointer-events:none;"></span>
            <img src="${escapeHtml(IMAGES.mukheRochokLogo)}" alt="Mukhe Rochok Official Map Pin" referrerpolicy="no-referrer" style="position:relative;z-index:2;width:62px;height:88px;object-fit:contain;display:block;filter:drop-shadow(0 8px 12px rgba(32,26,25,0.48)) drop-shadow(0 0 8px rgba(244,206,101,0.52));" />
          </div>
        `;

        const mainIcon = L.divIcon({
          className: 'mukhe-main-marker-wrapper',
          html: iconHtml,
          iconSize: [76, 96],
          iconAnchor: [38, 89],
          popupAnchor: [0, -84],
        });

        const popupHtml = `
          <div style="width:276px;padding:14px;font-family:'Plus Jakarta Sans',sans-serif;background:#FFF8EC;border-radius:12px;">
            <div style="display:flex;align-items:center;gap:11px;padding-bottom:10px;border-bottom:1px solid rgba(52,35,31,0.14);">
              <img src="${escapeHtml(IMAGES.mukheRochokLogo)}" alt="Mukhe Rochok Logo" referrerpolicy="no-referrer" style="width:48px;height:66px;object-fit:contain;display:block;flex-shrink:0;filter:drop-shadow(0 4px 8px rgba(32,26,25,0.26));" />
              <div style="min-width:0;">
                <p style="margin:0;font-family:'Fraunces',Georgia,serif;font-size:14px;font-weight:900;line-height:1.2;letter-spacing:0.02em;color:#1E0A08;text-transform:uppercase;">MUKHE ROCHOK – MINIATURE FOOD FESTIVAL</p>
              </div>
            </div>
            <p style="margin:10px 0 4px;font-size:13px;font-weight:800;color:#C51C1B;">City Square Ground, New Town, Kolkata.</p>
            <p style="margin:0 0 12px;font-size:11px;line-height:1.45;color:#2A120E;">${escapeHtml(EVENT_DESTINATION.address)}</p>
            <a href="${escapeHtml(MUKHE_ROCHOK_DIRECTIONS_URL)}" target="_blank" rel="noopener noreferrer" aria-label="Navigate to Mukhe Rochok" style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:10px 14px;background:#C51C1B;color:#FFF8EC;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;text-decoration:none;border-radius:8px;box-shadow:0 4px 10px rgba(217,56,41,0.3);">
              GET DIRECTIONS ↗
            </a>
          </div>
        `;

        const marker = L.marker([landmark.lat, landmark.lng], {
          icon: mainIcon,
          zIndexOffset: 1000,
        }).addTo(map);

        marker.bindTooltip('Mukhe Rochok · City Square Ground', {
          direction: 'top',
          offset: [0, -34],
        });

        marker.bindPopup(popupHtml, {
          className: 'mukhe-leaflet-popup',
          maxWidth: 300,
        });

        marker.on('click', () => {
          setSelectedLandmarkId(landmark.id);
        });

        markersRef.current[landmark.id] = marker;
      } else {
        const colors = getCategoryPinColors(landmark);
        const svg = getLandmarkMarkerSvg(landmark.category);

        const iconHtml = `
          <div style="width:30px;height:30px;border-radius:9999px;background:${colors.bg};color:${colors.fg};border:2px solid ${colors.ring};box-shadow:0 4px 10px rgba(32,26,25,0.32);display:flex;align-items:center;justify-content:center;">
            ${svg}
          </div>
        `;

        const icon = L.divIcon({
          className: 'mukhe-landmark-pin-wrapper',
          html: iconHtml,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          popupAnchor: [0, -16],
        });

        const popupHtml = `
          <div style="width:232px;padding:12px;font-family:'Plus Jakarta Sans',sans-serif;background:#FFF8EC;border-radius:10px;">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#C51C1B;">${escapeHtml(landmark.roleLabel)}</p>
            <p style="margin:3px 0 4px;font-family:'Fraunces',Georgia,serif;font-size:14px;font-weight:800;color:#1E0A08;line-height:1.2;">${escapeHtml(landmark.name)}</p>
            <p style="margin:0 0 10px;font-size:11px;line-height:1.4;color:#2A120E;">${escapeHtml(landmark.addressNote)}</p>
            <a href="${escapeHtml(MUKHE_ROCHOK_DIRECTIONS_URL)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:5px;padding:7px 10px;background:#2A120E;color:#FFF8EC;font-size:10.5px;font-weight:700;text-decoration:none;border-radius:6px;">
              Navigate to Mukhe Rochok ↗
            </a>
          </div>
        `;

        const marker = L.marker([landmark.lat, landmark.lng], {
          icon,
          zIndexOffset: 250,
        }).addTo(map);

        marker.bindTooltip(landmark.name, { direction: 'top', offset: [0, -14] });

        marker.bindPopup(popupHtml, {
          className: 'mukhe-landmark-popup',
          maxWidth: 255,
        });

        marker.on('click', () => {
          setSelectedLandmarkId(landmark.id);
        });

        markersRef.current[landmark.id] = marker;
      }
    }

    // Start focused neatly on all 8 New Town landmarks around City Square Ground
    map.fitBounds(landmarksBounds(), { padding: [52, 52], maxZoom: 14 });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
      routeLinesRef.current = {};
      userLayerRef.current = null;
    };
  }, [landmarksBounds]);

  // Emphasize selected approach road overlay smoothly when toggled
  useEffect(() => {
    for (const road of KOLKATA_APPROACH_ROADS) {
      const line = routeLinesRef.current[road.id];
      if (!line) continue;

      if (activeApproach === 'overview' || activeApproach === 'landmarks') {
        line.setStyle({ opacity: 0.72, weight: 4.5 });
      } else if (activeApproach === road.id) {
        line.setStyle({ opacity: 0.96, weight: 6.5 });
        line.bringToFront();
      } else {
        line.setStyle({ opacity: 0.22, weight: 3 });
      }
    }
  }, [activeApproach]);

  const handleSelectLandmark = (landmark: NewTownLandmark) => {
    setSelectedLandmarkId(landmark.id);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[landmark.id];
    if (!map) return;

    map.flyTo([landmark.lat, landmark.lng], landmark.isMainEvent ? 16 : 15, {
      duration: 0.85,
    });

    if (marker) {
      window.setTimeout(() => {
        marker.openPopup();
      }, 420);
    }
  };

  const handleApproachFilter = (filter: ApproachFilter) => {
    setActiveApproach(filter);
    const map = mapInstanceRef.current;
    if (!map) return;
    map.closePopup();

    if (filter === 'landmarks') {
      map.fitBounds(landmarksBounds(), { padding: [52, 52], maxZoom: 14 });
      return;
    }

    if (filter === 'overview') {
      map.fitBounds(kolkataOverviewBounds(), { padding: [44, 44], maxZoom: 12 });
      return;
    }

    const road = KOLKATA_APPROACH_ROADS.find((r) => r.id === filter);
    if (road) {
      map.fitBounds(L.latLngBounds(road.coordinates), { padding: [54, 54], maxZoom: 13 });
      routeLinesRef.current[road.id]?.openPopup();
    }
  };

  const handleResetToEvent = () => {
    setActiveApproach('landmarks');
    setSelectedLandmarkId('city-square-ground');
    const map = mapInstanceRef.current;
    if (!map) return;
    map.flyTo([EVENT_DESTINATION.lat, EVENT_DESTINATION.lng], 15, { duration: 0.8 });
    window.setTimeout(() => {
      markersRef.current['city-square-ground']?.openPopup();
    }, 450);
  };

  const handleUseCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoMessage(
        'Location services are unavailable in this browser. Tap "NAVIGATE TO MUKHE ROCHOK" to open live routing in Google Maps.',
      );
      return;
    }

    setLocating(true);
    setGeoMessage(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const coords: UserCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        setUserLocation(coords);
        setGeoMessage('Your current location is pinned relative to City Square Ground.');

        const map = mapInstanceRef.current;
        const userLayer = userLayerRef.current;
        if (map && userLayer) {
          userLayer.clearLayers();

          L.circle([coords.lat, coords.lng], {
            radius: Math.min(coords.accuracy || 120, 600),
            color: '#2563EB',
            fillColor: '#3B82F6',
            fillOpacity: 0.14,
            weight: 1.5,
          }).addTo(userLayer);

          L.polyline(
            [
              [coords.lat, coords.lng],
              [EVENT_DESTINATION.lat, EVENT_DESTINATION.lng],
            ],
            {
              color: '#2563EB',
              weight: 3,
              dashArray: '6, 6',
              opacity: 0.85,
            },
          ).addTo(userLayer);

          const userIcon = L.divIcon({
            className: 'mukhe-user-pin',
            html: `<div style="width:16px;height:16px;border-radius:9999px;background:#2563EB;border:3px solid #FFF8EC;box-shadow:0 4px 12px rgba(37,99,235,0.55);"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });

          L.marker([coords.lat, coords.lng], { icon: userIcon, zIndexOffset: 900 })
            .bindTooltip('Your Current Location', { permanent: true, direction: 'top', offset: [0, -8] })
            .addTo(userLayer);

          const bounds = L.latLngBounds([
            [coords.lat, coords.lng],
            [EVENT_DESTINATION.lat, EVENT_DESTINATION.lng],
          ]);
          map.fitBounds(bounds, { padding: [55, 55], maxZoom: 15 });
        }
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoMessage(
            'Location permission was denied. Tap "NAVIGATE TO MUKHE ROCHOK" to let Google Maps route directly from your device.',
          );
        } else {
          setGeoMessage(
            'Unable to fetch GPS location right now. Use "NAVIGATE TO MUKHE ROCHOK" to launch live Google Maps directions.',
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  return (
    <section
      id="how-to-reach"
      className="bg-[#F6E9CE] text-[#1E0A08] border-b border-[#2A120E]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        {/* Clean Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#2A120E]/18">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C51C1B]">
                Live Venue Map · New Town, Kolkata
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.06] text-[#1E0A08] text-balance">
                Find Us at {config.venueName || EVENT_DESTINATION.venueTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#2A120E] leading-relaxed">
                Tap our glowing Mukhe Rochok logo marker for instant directions, inspect major
                New Town landmarks, or toggle Kolkata&apos;s North, South, East &amp; West approach
                roads right inside the map.
              </p>
            </div>

            <a
              href={directDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-black uppercase tracking-[0.09em] bg-gradient-to-b from-[#C51C1B] to-[#8A0F12] hover:from-[#D92B24] hover:to-[#A91214] text-[#FFF8EC] carnival-ticket-btn shadow-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4 shrink-0 text-[#FFD15C]" aria-hidden="true" />
              <span>NAVIGATE TO MUKHE ROCHOK</span>
            </a>
          </div>
        </Reveal>

        {geoMessage && (
          <div
            role="status"
            className="mt-4 px-4 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#C51C1B]/35 text-xs sm:text-sm text-[#1E0A08] flex flex-wrap items-center justify-between gap-2 shadow-xs"
          >
            <span>{geoMessage}</span>
            <a
              href={directDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#C51C1B] underline underline-offset-4 whitespace-nowrap"
            >
              Open Google Maps ↗
            </a>
          </div>
        )}

        {/* ONE SINGLE UNIFIED INTERACTIVE MAP framed as vintage carnival signboard */}
        <div
          id="how-to-reach-map"
          className="mt-6 bg-[#FFF8EC] carnival-signboard-frame rounded-xl overflow-hidden shadow-2xl"
        >
          <div aria-hidden="true" className="h-3 w-full carnival-tent-red-gold" />
          {/* Integrated Map Control Bar */}
          <div className="px-3.5 sm:px-5 py-3 bg-[#2B0709] text-[#FFF8EC] flex flex-wrap items-center justify-between gap-2.5">
            {/* Kolkata Approach Roads & View Mode Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full py-0.5">
              <button
                type="button"
                onClick={() => handleApproachFilter('landmarks')}
                className={`min-h-[36px] px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeApproach === 'landmarks'
                    ? 'bg-[#F5B838] text-[#1E0A08]'
                    : 'bg-[#FFF8EC]/10 text-[#FFF8EC] hover:bg-[#FFF8EC]/20'
                }`}
              >
                New Town Landmarks
              </button>
              <button
                type="button"
                onClick={() => handleApproachFilter('overview')}
                className={`min-h-[36px] px-3 py-1.5 text-[11px] font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeApproach === 'overview'
                    ? 'bg-[#F5B838] text-[#1E0A08]'
                    : 'bg-[#FFF8EC]/10 text-[#FFF8EC] hover:bg-[#FFF8EC]/20'
                }`}
              >
                All Kolkata Roads
              </button>
              {KOLKATA_APPROACH_ROADS.map((road) => (
                <button
                  key={road.id}
                  type="button"
                  onClick={() => handleApproachFilter(road.id)}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeApproach === road.id
                      ? 'bg-[#FFF8EC] text-[#1E0A08]'
                      : 'bg-[#FFF8EC]/10 text-[#F6E9CE] hover:bg-[#FFF8EC]/20'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-[#FFF8EC]/70"
                    style={{ backgroundColor: road.color }}
                    aria-hidden="true"
                  />
                  <span>{road.zoneLabel.replace(' Kolkata', '')}</span>
                </button>
              ))}
            </div>

            {/* Event Focus, Geolocation, Reset & Zoom */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResetToEvent}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] bg-[#C51C1B] hover:bg-[#9E1413] text-[#FFF8EC] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Event Pin</span>
              </button>

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locating}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold bg-[#FFF8EC]/12 hover:bg-[#FFF8EC]/22 text-[#FFF8EC] border border-[#FFF8EC]/25 rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#F5B838]" aria-hidden="true" />
                <span>{locating ? 'Locating…' : 'My Location'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleApproachFilter('landmarks')}
                aria-label="Reset map overview"
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold bg-[#FFF8EC]/12 hover:bg-[#FFF8EC]/22 text-[#FFF8EC] border border-[#FFF8EC]/25 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>

              <div className="inline-flex items-center rounded-lg overflow-hidden border border-[#FFF8EC]/25">
                <button
                  type="button"
                  onClick={() => mapInstanceRef.current?.zoomIn()}
                  aria-label="Zoom in"
                  className="w-9 h-[36px] inline-flex items-center justify-center bg-[#FFF8EC]/10 hover:bg-[#FFF8EC]/22 text-[#FFF8EC] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => mapInstanceRef.current?.zoomOut()}
                  aria-label="Zoom out"
                  className="w-9 h-[36px] inline-flex items-center justify-center bg-[#FFF8EC]/10 hover:bg-[#FFF8EC]/22 text-[#FFF8EC] border-l border-[#FFF8EC]/20 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Interactive Map Canvas */}
          <div className="relative w-full h-[430px] sm:h-[550px] lg:h-[620px] bg-[#E8DEC8]">
            <div
              ref={mapContainerRef}
              aria-label="Interactive Mukhe Rochok location map showing City Square Ground, New Town landmarks, and Kolkata approach roads"
              className="w-full h-full z-10"
            />
          </div>

          {/* Compact Integrated Map Legend Strip (Part of the Single Map Frame) */}
          <div className="px-4 sm:px-5 py-3.5 bg-[#FFF8EC] border-t border-[#2A120E]/15 space-y-2.5">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#2A120E]/70 whitespace-nowrap shrink-0">
                Landmarks:
              </span>
              {NEW_TOWN_LANDMARKS.map((landmark) => {
                const isSelected = selectedLandmarkId === landmark.id;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => handleSelectLandmark(landmark)}
                    className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      landmark.isMainEvent
                        ? 'bg-[#C51C1B] text-[#FFF8EC] border-[#C51C1B] font-bold shadow-xs'
                        : isSelected
                          ? 'bg-[#F5B838] text-[#1E0A08] border-[#2A120E]'
                          : 'bg-[#F6E9CE]/70 text-[#1E0A08] border-[#2A120E]/18 hover:border-[#C51C1B]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        landmark.isMainEvent
                          ? 'bg-[#1E0A08]'
                          : landmark.category === 'park'
                            ? 'bg-[#1F5132]'
                            : 'bg-[#2A120E]'
                      }`}
                    >
                      {renderLegendIcon(landmark)}
                    </span>
                    <span>{landmark.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#2A120E]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#2A120E]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-extrabold uppercase tracking-[0.08em] text-[#2A120E]/70">
                  Approach Roads:
                </span>
                {KOLKATA_APPROACH_ROADS.map((road) => (
                  <button
                    key={road.id}
                    type="button"
                    onClick={() => handleApproachFilter(road.id)}
                    className="inline-flex items-center gap-1.5 hover:text-[#C51C1B] font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span
                      className="w-4 h-1 rounded-full inline-block"
                      style={{ backgroundColor: road.color }}
                      aria-hidden="true"
                    />
                    <span>{road.zoneLabel}</span>
                  </button>
                ))}
              </div>
              <span className="font-medium text-[#2A120E]/75">
                {EVENT_DESTINATION.address}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
