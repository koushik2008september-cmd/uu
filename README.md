# SkyDrop Bengaluru — Autonomous Drone Delivery Control Center

**SkyDrop Bengaluru** is a production-quality autonomous drone delivery dispatch, routing, telemetry, and onboard decision-making control center covering Greater Bengaluru, India.

## Features
- **Custom Bengaluru Map (MapLibre GL JS)**: Clean Google-Maps-inspired palette (soft light-grey land, pale blue lakes, white outlined roads, muted green parks) with Dark Mode toggle, bounded to Bengaluru metro limits (`12.9716° N, 77.5946° E`, zoom `10–18`).
- **5 Bengaluru Drone Hubs**: Koramangala, Whitefield, Indiranagar, Electronic City, and Hebbal.
- **No-Fly Zone Avoidance (A* Visibility Graph)**: Translucent red restricted zones for Kempegowda International Airport (BLR), HAL Airport, Yelahanka Air Force Station, Vidhana Soudha & Raj Bhavan, and DRDO/ADE. Routes automatically detour around restricted airspace.
- **Nominatim Geocoding + Map Pin Drop**: Search Bengaluru addresses or click anywhere on the map to auto-select the nearest hub, compute route distance, ETA, and cost (₹), validate parcel weight (max 5 kg), and launch autonomous missions.
- **Multi-Drone Live Fleet & Animated Quadcopter Markers**: Top-down quadcopter SVG with spinning propellers, heading rotation, pulsing glow ring, dashed planned path, solid flown trail, and lighter remaining route.
- **Autonomous Onboard Decision Engine (`src/engine/decisionEngine.ts`)**: Rule-based state machine handling low/critical battery, strong wind/storms, NFZ intrusions, aerial obstacles/birds, GPS loss (dead-reckoning), operator comm loss, motor/sensor faults, and unsafe delivery zones — with a **Simulate Failure** panel for live demos.
- **Extra Views**: Mission History analytics table and a dedicated Customer Live Tracking link (`?track=SKY-BLR-xxxx`).

## Folder Structure
```text
skydrop-bengaluru/
├── server/
│   └── index.mjs                 # Optional Node.js + WebSocket telemetry gateway
├── src/
│   ├── components/
│   │   ├── CustomerTracker.tsx   # Customer-facing live position & ETA view
│   │   ├── DeliveryPlanner.tsx   # Parcel form, hub auto-selection & pricing
│   │   ├── DroneMarkerIcon.tsx   # Animated top-down quadcopter SVG marker
│   │   ├── MapCanvas.tsx         # MapLibre GL map, NFZs, hubs, trails & drones
│   │   ├── MissionHistory.tsx    # Past deliveries & KPIs
│   │   ├── OperatorDashboard.tsx # 150ms telemetry, gauges, controls & failure sim
│   │   ├── SearchBar.tsx         # Nominatim Bengaluru autocomplete search
│   │   └── SpeedGauge.tsx        # SVG semicircular speedometer
│   ├── data/
│   │   ├── bengaluru.ts          # Hubs, NFZs, safe pads & curated landmarks
│   │   └── mapStyles.ts          # Custom light/dark MapLibre styles
│   ├── engine/
│   │   ├── decisionEngine.ts     # Pure rule-based autonomous state machine
│   │   ├── decisionEngine.test.ts
│   │   ├── geo.ts                # Haversine, bearing & polygon geometry
│   │   ├── pathPlanner.ts        # Visibility-graph + A* NFZ detour planner
│   │   └── pathPlanner.test.ts
│   ├── services/
│   │   ├── audioAlerts.ts        # Web Audio API emergency/warning chimes
│   │   └── geocoding.ts          # Nominatim Bengaluru-bounded search/reverse
│   ├── simulation/
│   │   ├── droneSimulator.ts     # InBrowserTelemetryTransport & WebSocket adapter
│   │   └── transport.ts          # Swappable ITelemetryTransport interface
│   ├── store/
│   │   └── useSkyDropStore.ts    # Zustand global state
│   └── types/
│       └── drone.ts              # Strict TypeScript domain interfaces
└── package.json
```

## Setup & Running Locally
```bash
# 1. Install dependencies
npm install

# 2. Run unit tests (decision engine & A* path planner)
npm test

# 3. Start the Vite dev server
npm run dev

# 4. (Optional) Start the Node.js WebSocket telemetry gateway
npm run server

# 5. Production build
npm run build
```

## Hardware Integration (MAVLink / MQTT / WebSocket)
SkyDrop Bengaluru decouples the React/Zustand UI from the flight simulator via `ITelemetryTransport` (`src/simulation/transport.ts`) and `WebSocketTelemetryTransport` (`src/simulation/droneSimulator.ts`).

To connect a physical PX4 / ArduPilot UAV:
1. **MAVLink to WebSocket Bridge**: Run `mavlink-router` or a `pymavlink` / Node.js worker listening on UDP `:14550` that converts `GLOBAL_POSITION_INT`, `SYS_STATUS`, `VFR_HUD`, and `GPS_RAW_INT` into SkyDrop `TelemetrySnapshot` JSON frames and pushes them to `ws://localhost:8080/telemetry` (`server/index.mjs`).
2. **MQTT Telemetry Broker**: Subscribe a gateway script to `skydrop/drone/+/telemetry` and forward `OperatorCommand` messages (`PAUSE`, `RETURN_TO_HOME`, `EMERGENCY_LAND`) onto `skydrop/drone/{id}/cmd` mapped to MAVLink `MAV_CMD_NAV_RETURN_TO_LAUNCH` / `MAV_CMD_NAV_LAND`.
3. **Swap Transport**: In `src/store/useSkyDropStore.ts`, replace `new InBrowserTelemetryTransport(true)` with `new WebSocketTelemetryTransport('ws://localhost:8080/telemetry')`. No UI or dashboard code changes are required.
