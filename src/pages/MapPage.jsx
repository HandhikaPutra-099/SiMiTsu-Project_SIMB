import { useState, useEffect, useRef } from 'react'
import { Layers, Globe, Shield, RadioTower } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { dotColor } from '../data/tsunamiEvents'
import { fetchTsunamiEvents } from '../data/apiClient'
import { tectonicPlates, generalPlateLabels, sensors } from '../data/mapLayers'

export default function MapPage() {
  const [searchParams] = useSearchParams()
  const focusLat = searchParams.has('lat') ? Number(searchParams.get('lat')) : null
  const focusLng = searchParams.has('lng') ? Number(searchParams.get('lng')) : null
  const focusMagnitude = searchParams.get('mag')
  const focusRegion = searchParams.get('region')
  const focusDate = searchParams.get('date')
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const earthquakeMarkerRef = useRef(null)
  const layerGroupsRef = useRef({
    plates: null,
    tsunami: null,
    sensor: null,
  })

  const [activeFilter, setActiveFilter] = useState('all')
  const [historicalEvents, setHistoricalEvents] = useState([])

  useEffect(() => {
    fetchTsunamiEvents()
      .then(setHistoricalEvents)
      .catch((error) => console.error('Gagal memuat arsip tsunami untuk peta:', error))
  }, [])

  useEffect(() => {
    // Check if Leaflet is loaded
    if (typeof window === 'undefined' || !window.L || !mapContainerRef.current) return
    const L = window.L

    // Avoid duplicate initialization
    if (mapInstanceRef.current) return

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center: [-2.5, 118.0],
      zoom: 5,
      minZoom: 4,
      maxZoom: 12,
      zoomControl: true,
    })
    mapInstanceRef.current = map

    // Base satellite imagery tile layer
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; Sumber: Esri, USGS, GeoEye, NOAA',
        maxZoom: 18,
      }
    ).addTo(map)

    // Boundaries and place names overlay
    L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '',
        maxZoom: 18,
        opacity: 0.75,
      }
    ).addTo(map)

    // Layer 1: Tsunami Historis (datanya akan diisi dari PostgreSQL).
    const tsunamiLayer = L.layerGroup()
    layerGroupsRef.current.tsunami = tsunamiLayer

    // Layer 2: Lempeng Tektonik
    const platesLayer = L.layerGroup()
    tectonicPlates.forEach((plate) => {
      const polyline = L.polyline(plate.coords, plate.style).bindTooltip(plate.tooltip, {
        sticky: true,
      })
      platesLayer.addLayer(polyline)

      if (plate.label) {
        const icon = L.divIcon({
          html: `<div style="background: rgba(10,14,26,0.85); color: ${plate.label.color}; padding: 2px 6px; border-radius: 4px; font-size: 9px; font-weight: 800; white-space: nowrap; border: 1px solid ${plate.label.color}; pointer-events: none; font-family: monospace;">${plate.label.text}</div>`,
          className: '',
          iconAnchor: [40, 10],
        })
        platesLayer.addLayer(L.marker([plate.label.lat, plate.label.lng], { icon, interactive: false }))
      }
    })

    generalPlateLabels.forEach((gl) => {
      const icon = L.divIcon({
        html: `<div style="background: rgba(10,14,26,0.8); color: ${gl.color}; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 800; white-space: nowrap; border: 1px dashed ${gl.color}; pointer-events: none; letter-spacing: 0.05em;">${gl.text}</div>`,
        className: '',
        iconAnchor: [50, 10],
      })
      platesLayer.addLayer(L.marker([gl.lat, gl.lng], { icon, interactive: false }))
    })
    layerGroupsRef.current.plates = platesLayer

    // Layer 3: Sensor BMKG
    const sensorLayer = L.layerGroup()
    sensors.forEach((s) => {
      const color = s.type === 'dart' ? '#0ea5e9' : s.type === 'tide' ? '#22d3ee' : '#818cf8'
      const iconLabel = s.type === 'dart' ? '📡' : s.type === 'tide' ? '🌊' : '📻'
      const typeName =
        s.type === 'dart' ? 'DART / OBP Buoy' : s.type === 'tide' ? 'Tide Gauge BMKG' : 'OBS Seismometer'

      const customIcon = L.divIcon({
        html: `<div style="position: relative; width: 22px; height: 22px;">
                 <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 12px; height: 12px; border-radius: 50%; background: ${color}; border: 2px solid #ffffff; z-index: 2;"></div>
                 <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 22px; height: 22px; border-radius: 50%; background: ${color}; opacity: 0.35; animation: sensor-pulse 2s ease-in-out infinite;"></div>
               </div>`,
        className: '',
        iconAnchor: [11, 11],
      })

      const marker = L.marker([s.lat, s.lng], { icon: customIcon }).bindPopup(
        `<div>
          <strong style="color: ${color}; font-size: 13px;">${iconLabel} ${s.name}</strong>
          <div style="color: #64748b; font-size: 10px; text-transform: uppercase; font-weight: 700; margin-top: 2px;">${typeName}</div>
          <div style="color: #cbd5e1; font-size: 11px; margin-top: 6px; line-height: 1.5;">${s.desc}</div>
          <div style="color: #f59e0b; font-size: 9px; margin-top: 4px; font-style: italic;">*Posisi sensor ilustratif jejaring InaTEWS</div>
        </div>`
      )
      sensorLayer.addLayer(marker)
    })
    layerGroupsRef.current.sensor = sensorLayer

    // Add all layers initially
    platesLayer.addTo(map)
    tsunamiLayer.addTo(map)
    sensorLayer.addTo(map)

    // Invalidate size to guarantee no partial grey render
    setTimeout(() => {
      map.invalidateSize()
    }, 250)

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  // Load archived tsunami markers from the PostgreSQL API.
  useEffect(() => {
    const map = mapInstanceRef.current
    const L = typeof window !== 'undefined' ? window.L : null
    const tsunamiLayer = layerGroupsRef.current.tsunami
    if (!map || !L || !tsunamiLayer) return

    tsunamiLayer.clearLayers()
    historicalEvents.forEach((event) => {
      if (event.lat == null || event.lng == null) return

      const color = dotColor(event.mag)
      const radius = event.mag >= 8.5 ? 12 : event.mag >= 7.8 ? 10 : event.mag >= 7.0 ? 8 : 6
      const marker = L.circleMarker([event.lat, event.lng], {
        radius,
        fillColor: color,
        color: '#ffffff',
        weight: 1.5,
        opacity: 0.95,
        fillOpacity: 0.85,
      })

      const popup = document.createElement('div')
      const title = document.createElement('strong')
      title.textContent = `${event.name} (${event.year})`
      title.style.cssText = 'color:#0ea5e9; font-size:14px; display:block; margin-bottom:4px;'
      const details = document.createElement('div')
      details.style.cssText = 'font-size:12px; color:#cbd5e1; line-height:1.6;'
      details.textContent = `Magnitudo: ${event.mag == null ? 'Vulkanik' : `M${event.mag}`} · Tinggi maks.: ${event.height == null ? '—' : `${event.height} m`} · Korban jiwa: ${event.victims} · Penyebab: ${event.cause}`
      popup.append(title, details)
      marker.bindPopup(popup)
      tsunamiLayer.addLayer(marker)
    })
  }, [historicalEvents])

  // Focus the selected BMKG earthquake when arriving from the Gempa Terkini page.
  useEffect(() => {
    const map = mapInstanceRef.current
    const L = typeof window !== 'undefined' ? window.L : null
    if (!map || !L || !Number.isFinite(focusLat) || !Number.isFinite(focusLng)) return

    if (earthquakeMarkerRef.current) {
      map.removeLayer(earthquakeMarkerRef.current)
    }

    const popupContent = document.createElement('div')
    const popupTitle = document.createElement('strong')
    const popupRegion = document.createElement('div')
    const popupDate = document.createElement('div')

    popupTitle.textContent = `Gempa BMKG M ${focusMagnitude || '-'}`
    popupRegion.textContent = focusRegion || 'Episentrum gempa BMKG'
    popupRegion.style.cssText = 'color:#cbd5e1; margin-top:4px;'
    popupDate.textContent = focusDate || ''
    popupDate.style.cssText = 'color:#94a3b8; font-size:11px; margin-top:3px;'
    popupContent.append(popupTitle, popupRegion, popupDate)

    earthquakeMarkerRef.current = L.circleMarker([focusLat, focusLng], {
      radius: 12,
      fillColor: '#55dce8',
      color: '#ffffff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.95,
    }).addTo(map)

    earthquakeMarkerRef.current.bindPopup(popupContent)
    map.setView([focusLat, focusLng], 7, { animate: true })
    earthquakeMarkerRef.current.openPopup()

    return () => {
      if (earthquakeMarkerRef.current && map.hasLayer(earthquakeMarkerRef.current)) {
        map.removeLayer(earthquakeMarkerRef.current)
      }
      earthquakeMarkerRef.current = null
    }
  }, [focusLat, focusLng, focusMagnitude, focusRegion, focusDate])

  // Handle Layer Filtering
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return
    const { plates, tsunami, sensor } = layerGroupsRef.current
    if (!plates || !tsunami || !sensor) return

    const showPlates = activeFilter === 'all' || activeFilter === 'plates'
    const showTsunami = activeFilter === 'all' || activeFilter === 'tsunami'
    const showSensor = activeFilter === 'all' || activeFilter === 'sensor'

    if (showPlates) {
      if (!map.hasLayer(plates)) map.addLayer(plates)
    } else {
      if (map.hasLayer(plates)) map.removeLayer(plates)
    }

    if (showTsunami) {
      if (!map.hasLayer(tsunami)) map.addLayer(tsunami)
    } else {
      if (map.hasLayer(tsunami)) map.removeLayer(tsunami)
    }

    if (showSensor) {
      if (!map.hasLayer(sensor)) map.addLayer(sensor)
    } else {
      if (map.hasLayer(sensor)) map.removeLayer(sensor)
    }
  }, [activeFilter])

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8 border-b border-[#1e293b]/70 pb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
              SISTEM PEMETAAN SPASIAL / GEODETIK
            </span>
            <span className="h-px w-8 bg-[#1e293b]" aria-hidden="true" />
            <Globe className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Peta Risiko Tsunami Indonesia
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94a3b8] leading-relaxed">
            Visualisasi batas lempeng tektonik, rekaman episentrum tsunami historis, dan sebaran instrumen laut InaTEWS.
          </p>
        </div>
      </header>

      {Number.isFinite(focusLat) && Number.isFinite(focusLng) && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#0ea5e9]/40 bg-[#0ea5e9]/10 px-5 py-3 text-xs sm:text-sm text-[#7dd3fc]">
          <div className="flex items-center gap-2.5">
            <RadioTower className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
            <span>
              <strong>Episentrum Terpilih:</strong> Menampilkan gempa BMKG {focusMagnitude ? `M ${focusMagnitude}` : ''} ({focusRegion || 'Wilayah Terpilih'}) pada peta.
            </span>
          </div>
          <span className="font-mono text-xs text-[#94a3b8] shrink-0">{focusDate || ''}</span>
        </div>
      )}

      {/* Layer Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-[#111827] p-2 sm:p-2.5 rounded-xl border border-[#1e293b]">
        <div className="flex items-center gap-2 px-2">
          <Layers className="w-3.5 h-3.5 text-[#0ea5e9]" aria-hidden="true" />
          <span className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">
            Lapisan Data:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] ${activeFilter === 'all'
              ? 'bg-[#1a2234] text-white border border-[#0ea5e9]/50 shadow-sm'
              : 'text-[#94a3b8] hover:text-white hover:bg-[#0a0e1a]'
              }`}
          >
            Tampilkan Semua
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('plates')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] ${activeFilter === 'plates'
              ? 'bg-[#1a2234] text-[#f97316] border border-[#f97316]/50 shadow-sm'
              : 'text-[#94a3b8] hover:text-white hover:bg-[#0a0e1a]'
              }`}
          >
            Lempeng Tektonik
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('tsunami')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] ${activeFilter === 'tsunami'
              ? 'bg-[#1a2234] text-[#ef4444] border border-[#ef4444]/50 shadow-sm'
              : 'text-[#94a3b8] hover:text-white hover:bg-[#0a0e1a]'
              }`}
          >
            Tsunami Historis ({historicalEvents.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('sensor')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] ${activeFilter === 'sensor'
              ? 'bg-[#1a2234] text-[#38bdf8] border border-[#0ea5e9]/50 shadow-sm'
              : 'text-[#94a3b8] hover:text-white hover:bg-[#0a0e1a]'
              }`}
          >
            Sensor InaTEWS ({sensors.length})
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="rounded-xl border border-[#1e293b] bg-[#111827] overflow-hidden shadow-2xl">
        <div ref={mapContainerRef} data-lenis-prevent className="w-full h-[580px] z-10" aria-label="Peta Geospasial Interaktif Tsunami Indonesia" />

        {/* Dynamic Categorized Legend Bar */}
        <div className="p-4 bg-[#0d1322] border-t border-[#1e293b] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#94a3b8]">
          <span className="font-mono text-[11px] font-bold text-white uppercase tracking-wider">
            LEGENDA:
          </span>

          {(activeFilter === 'all' || activeFilter === 'tsunami') && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] inline-block" />
                <span>Besar (M ≥ 8.0)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] inline-block" />
                <span>Menengah (7.0 – 7.9)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] inline-block" />
                <span>Ringan / Vulkanik</span>
              </div>
            </>
          )}

          {(activeFilter === 'all' || activeFilter === 'plates') && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-4 h-1 bg-[#ff6b00] inline-block rounded" />
                <span>Palung Sunda & Busur Banda</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-1 bg-[#8b5cf6] inline-block rounded" />
                <span>Palung Filipina / Maluku</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-1 bg-[#f59e0b] inline-block rounded" />
                <span>Sesar Geser Mendatar</span>
              </div>
            </>
          )}

          {(activeFilter === 'all' || activeFilter === 'sensor') && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9] inline-block" />
                <span>Buoy Tekanan DART</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee] inline-block" />
                <span>Stasiun Tide Gauge</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#818cf8] inline-block" />
                <span>OBS Seismograf Dasar Laut</span>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
