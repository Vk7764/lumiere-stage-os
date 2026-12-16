import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Film,
  Camera,
  Aperture,
  Sparkles,
  Sliders,
  Sun,
  Moon,
  HelpCircle,
  Check,
  X,
  Search,
  Download,
  RefreshCw,
  Play,
  Pause,
  Layers,
  Cpu,
  Zap,
  Eye,
  Monitor,
  Palette,
  Volume2,
  ArrowUpRight,
  ChevronRight,
  Video,
  Clapperboard,
  Gauge
} from 'lucide-react';

// ============================================================================
// 1. PRODUCTION SLATES, LED ENVIRONMENTS, LENSES, LIGHTING & SHOT CATALOGS
// ============================================================================
const STORAGE_KEY = 'lumierestage_os_studio_v1';

const PRODUCTION_SLATES = [
  {
    id: 'chronos',
    code: 'SLATE-CHR',
    name: 'Project Chronos',
    shortLabel: 'Project Chronos • Sci-Fi Feature — 8K Anamorphic',
    director: 'Elena Vance, ASC',
    aspectRatio: '2.39:1 Anamorphic',
    baseLatencyMs: 8.3,
    baseGpusOnline: 64,
    baseSavingsM: 1.48,
    baseTurnaroundPct: 72
  },
  {
    id: 'hyperion',
    code: 'SLATE-HYP',
    name: 'Apex Hyperion',
    shortLabel: 'Apex Hyperion • Global Automotive Spot',
    director: 'Marcus Chen',
    aspectRatio: '1.85:1 Spherical 120fps',
    baseLatencyMs: 6.9,
    baseGpusOnline: 48,
    baseSavingsM: 0.94,
    baseTurnaroundPct: 78
  },
  {
    id: 'solstice',
    code: 'SLATE-SOL',
    name: 'Solstice',
    shortLabel: 'Solstice • AI Music Film',
    director: 'Sora Takahashi',
    aspectRatio: '2.00:1 Univisium',
    baseLatencyMs: 7.4,
    baseGpusOnline: 56,
    baseSavingsM: 1.12,
    baseTurnaroundPct: 81
  }
];

const LED_BACKDROP_WORLDS = [
  {
    id: 'neo-tokyo',
    name: 'Neo-Tokyo Cyber Rain',
    subtitle: 'UE5.5 Raytraced Rain • Volumetric Neon Reflections',
    wallStart: '#38BDF8',
    wallMid: '#8B5CF6',
    wallEnd: '#EC4899',
    bounceFill: 'rgba(139, 92, 246, 0.16)',
    propRim: '#EC4899',
    nitsPeak: '2,400 nits',
    unrealScene: 'LVL_NeoTokyo_WetAsphalt_8K'
  },
  {
    id: 'sahara-dunes',
    name: 'Sahara Golden Dunes',
    subtitle: 'Lumen Global Illumination • 18° Golden Hour Sun',
    wallStart: '#F59E0B',
    wallMid: '#F97316',
    wallEnd: '#FDE047',
    bounceFill: 'rgba(245, 158, 11, 0.16)',
    propRim: '#FBBF24',
    nitsPeak: '2,800 nits',
    unrealScene: 'LVL_ErgChebbi_GoldenHour_8K'
  },
  {
    id: 'orbital-airlock',
    name: 'Orbital Airlock Bay',
    subtitle: 'Zero-G Earth Horizon • Hard Specular Titanium',
    wallStart: '#0284C7',
    wallMid: '#38BDF8',
    wallEnd: '#E0F2FE',
    bounceFill: 'rgba(56, 189, 248, 0.16)',
    propRim: '#38BDF8',
    nitsPeak: '2,200 nits',
    unrealScene: 'LVL_LEO_StationDock_8K'
  },
  {
    id: 'nordic-fjord',
    name: 'Nordic Fjord Twilight',
    subtitle: 'Aurora Borealis Sky Dome • Mist Particle Volume',
    wallStart: '#10B981',
    wallMid: '#06B6D4',
    wallEnd: '#6366F1',
    bounceFill: 'rgba(16, 185, 129, 0.16)',
    propRim: '#10B981',
    nitsPeak: '2,100 nits',
    unrealScene: 'LVL_Lofoten_AuroraMist_8K'
  }
];

const ANAMORPHIC_LENSES = [
  { mm: 24, label: '24mm', fovDeg: 74, spreadPx: 196, desc: 'Ultra-Wide Vista' },
  { mm: 35, label: '35mm', fovDeg: 54, spreadPx: 146, desc: 'Classic Anamorphic' },
  { mm: 50, label: '50mm', fovDeg: 40, spreadPx: 108, desc: 'Hero Medium' },
  { mm: 85, label: '85mm', fovDeg: 24, spreadPx: 68, desc: 'Telephoto Portrait' }
];

const LIGHTING_PRESETS = [
  {
    id: 'tungsten-3200',
    label: '3200K Tungsten',
    beamColor: '#F59E0B',
    panelFill: 'rgba(245, 158, 11, 0.25)',
    kelvin: '3200K • +0.1 Tint'
  },
  {
    id: 'daylight-5600',
    label: '5600K Daylight',
    beamColor: '#38BDF8',
    panelFill: 'rgba(56, 189, 248, 0.24)',
    kelvin: '5600K • 0.0 Tint'
  },
  {
    id: 'cyber-rim',
    label: 'Cyber Magenta/Cyan',
    beamColor: '#EC4899',
    panelFill: 'rgba(236, 72, 153, 0.26)',
    kelvin: 'Dual-Gel • 4800K Base'
  }
];

const INITIAL_DAILIES_TAKES = [
  {
    id: 'TAKE-14A-03',
    title: 'Scene 14A • Take 03',
    subtitle: 'Hero Dolly Push-In • Rain Refraction Pass',
    timecode: '01:14:22:08',
    cameraRig: 'ARRI Alexa 65 • 35mm Panavision C-Series',
    codec: '8K ProRes 4444 XQ',
    status: 'Circle Take',
    progressPct: 100,
    lutApplied: 'Kodak 2383 Print'
  },
  {
    id: 'TAKE-18B-01',
    title: 'Scene 18B • Take 01',
    subtitle: 'Vehicle Cockpit Tracking • 120fps Genlock',
    timecode: '01:42:09:19',
    cameraRig: 'RED V-Raptor XL • 50mm Atlas Orion',
    codec: '8K R3D Raw 16-Bit',
    status: 'Synced C2C',
    progressPct: 100,
    lutApplied: 'Teal & Amber Blockbuster'
  },
  {
    id: 'VFX-09-NERF',
    title: 'VFX Plate 09 • Neural Upscale',
    subtitle: 'AI NeRF Background Extension & Denoise',
    timecode: '02:05:44:02',
    cameraRig: 'Sony VENICE 2 • 24mm Cooke Anamorphic',
    codec: '6K EXR Sequence',
    status: 'Neural Ready',
    progressPct: 100,
    lutApplied: 'Clean Log-C Neutral'
  },
  {
    id: 'TAKE-21C-04',
    title: 'Scene 21C • Take 04',
    subtitle: 'Close-Up Dialogue • Rim Light Match',
    timecode: '02:19:11:15',
    cameraRig: 'ARRI Alexa 65 • 85mm Panavision C-Series',
    codec: '8K ProRes 4444 XQ',
    status: 'Synced C2C',
    progressPct: 100,
    lutApplied: 'Bleach Bypass Noir'
  }
];

const RESOLUTION_TIERS = [
  { index: 0, label: '4K 24fps', computeMult: 0.72, pixelsLabel: '4096 × 2160 • 24p' },
  { index: 1, label: '4K 60fps', computeMult: 1.0, pixelsLabel: '4096 × 2160 • 60p' },
  { index: 2, label: '6K 60fps', computeMult: 1.38, pixelsLabel: '6144 × 3160 • 60p' },
  { index: 3, label: '8K 120fps', computeMult: 1.85, pixelsLabel: '8192 × 4320 • 120p' }
];

const LUT_PRESETS = [
  {
    id: 'kodak-2383',
    name: 'Kodak 2383 Print',
    desc: 'Rich theatrical contrast, deep velvet blacks & warm skin roll-off',
    lift: -4,
    gamma: 6,
    gain: 8,
    redGain: 1.12,
    greenGain: 1.0,
    blueGain: 0.9,
    gamutPct: 99.8
  },
  {
    id: 'bleach-bypass',
    name: 'Bleach Bypass Noir',
    desc: 'Silver-retained high-contrast metallic sheen with desaturated highlights',
    lift: -10,
    gamma: -4,
    gain: 14,
    redGain: 0.94,
    greenGain: 0.96,
    blueGain: 1.04,
    gamutPct: 99.5
  },
  {
    id: 'teal-amber',
    name: 'Teal & Amber Blockbuster',
    desc: 'Separated cyan shadows with luminous amber practical highlights',
    lift: -6,
    gamma: 4,
    gain: 10,
    redGain: 1.16,
    greenGain: 0.98,
    blueGain: 1.14,
    gamutPct: 99.9
  },
  {
    id: 'log-c-neutral',
    name: 'Clean Log-C Neutral',
    desc: 'Linear scene-referred ACEScct camera negative for VFX compositing',
    lift: 0,
    gamma: 0,
    gain: 0,
    redGain: 1.0,
    greenGain: 1.0,
    blueGain: 1.0,
    gamutPct: 100.0
  }
];

const INITIAL_ATMOS_STEMS = [
  { id: 'stem-dialogue', name: 'Dialogue & Boom ADR', channel: '7.1.4 Center / Bed', db: -6.2, muted: false },
  { id: 'stem-foley', name: 'Foley & Stage Ambience', channel: 'Atmos Overhead L/R', db: -14.5, muted: false },
  { id: 'stem-score', name: 'Orchestral & Synth Score', channel: 'Wide Surround Array', db: -9.8, muted: false },
  { id: 'stem-lfe', name: 'LFE Sub-Harmonic', channel: 'Subwoofer 20–120Hz', db: -11.0, muted: false }
];

const SHOT_DELIVERY_LEDGER = [
  {
    id: 'SH-014A',
    scene: 'Scene 14A • Rain Alley Tracking',
    vfxAsset: 'UE5 Neo-Tokyo Volumetrics + Neural Denoise',
    codec: '8K ProRes 4444 XQ',
    frames: '1,440 f (12.0s)',
    status: 'Final Graded',
    deliveryTarget: 'DI Master Vault • ACEScct'
  },
  {
    id: 'SH-018B',
    scene: 'Scene 18B • Cockpit Hyper-Drive',
    vfxAsset: 'LED nDisplay Frustum + 120fps Genlock',
    codec: '8K ProRes 4444 XQ',
    frames: '2,160 f (18.0s)',
    status: 'Final Graded',
    deliveryTarget: 'IMAX DCP Mastering'
  },
  {
    id: 'SH-022X',
    scene: 'Scene 22X • Orbital Airlock Breach',
    vfxAsset: 'AI NeRF Extension + Zero-G Particle Sim',
    codec: '6K EXR Sequence',
    frames: '960 f (16.0s)',
    status: 'Neural Rendering',
    deliveryTarget: 'H100 Render Node #14'
  },
  {
    id: 'SH-027C',
    scene: 'Scene 27C • Dune Horizon Wide',
    vfxAsset: 'Sahara Lumen Sun + Physical Wind Rig',
    codec: '4K DNxHR HQX',
    frames: '720 f (12.0s)',
    status: 'Review Ready',
    deliveryTarget: 'Frame.io C2C Director Cut'
  },
  {
    id: 'SH-031D',
    scene: 'Scene 31D • Aurora Fjord Finale',
    vfxAsset: 'Multi-Camera Inner Frustum + Atmos Sync',
    codec: '6K EXR Sequence',
    frames: '1,800 f (30.0s)',
    status: 'Review Ready',
    deliveryTarget: 'Frame.io C2C Director Cut'
  }
];

// ============================================================================
// 2. FORMATTING HELPERS
// ============================================================================
function formatCurrency(val) {
  return '$' + Math.round(val).toLocaleString('en-US');
}

function formatCompactMillions(val) {
  if (Math.abs(val) >= 1000000) {
    return (val < 0 ? '-$' : '$') + (Math.abs(val) / 1000000).toFixed(2) + 'M';
  }
  return (val < 0 ? '-$' : '$') + Math.round(Math.abs(val)).toLocaleString('en-US');
}

// ============================================================================
// 3. INTERACTIVE CURVED 270° LED-VOLUME STAGE & CAMERA FRUSTUM SVG
// ============================================================================
function LedVolumeStageSVG({
  slate,
  ledWorld,
  dollyDistanceM,
  lensObj,
  lightingPreset,
  isRenderPulseActive,
  isDaylightUI
}) {
  // Map dollyDistanceM (2m .. 14m) to camera Y position on the stage track (244 .. 368)
  const clampedDist = Math.max(2, Math.min(14, dollyDistanceM));
  const camY = 244 + ((clampedDist - 2) / 12) * 124;
  const camX = 410;

  // Compute camera frustum spread on the curved LED wall based on lens focal length & distance
  const distanceFactor = 0.72 + ((clampedDist - 2) / 12) * 0.45;
  const halfSpread = Math.min(255, lensObj.spreadPx * distanceFactor);
  const frustumTopY = 104;
  const leftHitX = camX - halfSpread;
  const rightHitX = camX + halfSpread;

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border transition-colors ${
        isDaylightUI
          ? 'border-slate-300 bg-[#06070B] shadow-lg'
          : 'border-slate-800 bg-[#06070B] shadow-2xl'
      }`}
    >
      <svg
        viewBox="0 0 820 430"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`${slate.name} Curved 270-Degree LED-Volume Soundstage and Camera Frustum`}
      >
        <defs>
          <pattern id="soundstageGrid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path
              d="M 26 0 L 0 0 0 26"
              fill="none"
              stroke="rgba(139, 92, 246, 0.09)"
              strokeWidth="0.75"
            />
          </pattern>

          {/* Dynamic Curved Micro-LED Wall Gradient */}
          <linearGradient id="ledWallScreenGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={ledWorld.wallStart} />
            <stop offset="50%" stopColor={ledWorld.wallMid} />
            <stop offset="100%" stopColor={ledWorld.wallEnd} />
          </linearGradient>

          {/* Ambient Stage Bounce Light from LED Wall */}
          <radialGradient id="ledStageBounceGrad" cx="50%" cy="22%" r="65%">
            <stop offset="0%" stopColor={ledWorld.wallMid} stopOpacity="0.32" />
            <stop offset="55%" stopColor={ledWorld.wallStart} stopOpacity="0.1" />
            <stop offset="100%" stopColor="rgba(6, 7, 11, 0)" />
          </radialGradient>

          {/* Camera Frustum Beam Gradient */}
          <linearGradient id="cameraFrustumGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.34)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0.06)" />
          </linearGradient>
        </defs>

        {/* 1. SOUNDSTAGE FLOOR & COORDINATE GRID */}
        <rect x="0" y="0" width="820" height="430" fill="#06070B" />
        <rect x="0" y="0" width="820" height="430" fill="url(#soundstageGrid)" />

        {/* Ambient LED Wall Bounce Light across Stage Floor */}
        <ellipse cx="410" cy="185" rx="310" ry="155" fill="url(#ledStageBounceGrad)" />

        {/* 2. CURVED 270° MICRO-LED VOLUME WALL (OUTER TRUSS + INNER EMITTER ARC) */}
        {/* Outer Structural Truss Backing */}
        <path
          d="M 118 282 C 118 82, 702 82, 702 282"
          fill="none"
          stroke="#1E293B"
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Active Micro-LED Emitter Surface */}
        <path
          d="M 118 282 C 118 82, 702 82, 702 282"
          fill="none"
          stroke="url(#ledWallScreenGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Inner nDisplay Frustum Calibration Wire */}
        <path
          d="M 128 282 C 128 96, 692 96, 692 282"
          fill="none"
          stroke="rgba(255, 255, 255, 0.28)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* World Backdrop Sky/Horizon Silhouette Accent Inside Volume */}
        <g opacity="0.78" pointerEvents="none">
          {ledWorld.id === 'neo-tokyo' && (
            <g stroke="#38BDF8" strokeWidth="1" fill="rgba(15, 23, 42, 0.7)">
              <rect x="295" y="102" width="18" height="32" rx="2" />
              <rect x="322" y="92" width="24" height="42" rx="2" />
              <rect x="398" y="88" width="26" height="46" rx="2" />
              <rect x="476" y="96" width="22" height="38" rx="2" />
              <rect x="506" y="105" width="16" height="29" rx="2" />
            </g>
          )}
          {ledWorld.id === 'sahara-dunes' && (
            <g>
              <circle cx="410" cy="108" r="18" fill="#FDE047" opacity="0.85" />
              <path
                d="M 240 138 Q 330 114 420 136 T 580 134"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2"
              />
            </g>
          )}
          {ledWorld.id === 'orbital-airlock' && (
            <g stroke="#38BDF8" strokeWidth="1.2" fill="none">
              <circle cx="410" cy="112" r="22" />
              <line x1="365" y1="112" x2="455" y2="112" />
              <line x1="410" y1="86" x2="410" y2="138" />
            </g>
          )}
          {ledWorld.id === 'nordic-fjord' && (
            <g>
              <path
                d="M 260 106 Q 340 86 415 104 T 560 98"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                opacity="0.85"
              />
              <polygon
                points="320,136 355,104 390,136 425,100 465,136"
                fill="rgba(15, 23, 42, 0.8)"
                stroke="#38BDF8"
                strokeWidth="1"
              />
            </g>
          )}
        </g>

        {/* 3. CEILING OVERHEAD SOFTBOX LIGHTING PANELS (KEY & RIM KELVIN) */}
        {[
          { x: 205, y: 156, label: 'KEY-L' },
          { x: 365, y: 142, label: 'SKY-C' },
          { x: 525, y: 156, label: 'RIM-R' }
        ].map((panel) => (
          <g key={panel.label}>
            {/* Volumetric Light Beam Cone */}
            <polygon
              points={`${panel.x + 10},${panel.y + 18} ${panel.x + 80},${panel.y + 18} ${
                panel.x + 105
              },${panel.y + 72} ${panel.x - 15},${panel.y + 72}`}
              fill={lightingPreset.panelFill}
              pointerEvents="none"
            />
            <rect
              x={panel.x}
              y={panel.y}
              width="90"
              height="18"
              rx="4"
              fill="#0F172A"
              stroke={lightingPreset.beamColor}
              strokeWidth="1.4"
            />
            <text
              x={panel.x + 45}
              y={panel.y + 12}
              textAnchor="middle"
              fontSize="8"
              fontFamily="monospace"
              fontWeight="bold"
              fill={lightingPreset.beamColor}
            >
              {panel.label} • {lightingPreset.label.split(' ')[0]}
            </text>
          </g>
        ))}

        {/* 4. PHYSICAL FOREGROUND SET PROPS (HERO VEHICLE / ARCHITECTURAL SET PIECE) */}
        <g>
          <polygon
            points="335,204 365,182 455,182 485,204 472,216 348,216"
            fill="#0F172A"
            stroke={ledWorld.propRim}
            strokeWidth="1.6"
          />
          <line
            x1="365"
            y1="182"
            x2="455"
            y2="182"
            stroke={lightingPreset.beamColor}
            strokeWidth="2.2"
          />
          <text
            x="410"
            y="204"
            textAnchor="middle"
            fontSize="8"
            fontFamily="monospace"
            fontWeight="bold"
            fill="#F8FAFC"
          >
            PHYSICAL HERO SET PIECE
          </text>
        </g>

        {/* 5. MOTORIZED CAMERA DOLLY TRACK & DISTANCE MARKERS */}
        <g>
          <rect
            x="398"
            y="234"
            width="24"
            height="152"
            rx="4"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#334155"
            strokeWidth="1.2"
          />
          <line x1="404" y1="238" x2="404" y2="382" stroke="#64748B" strokeWidth="1.2" />
          <line x1="416" y1="238" x2="416" y2="382" stroke="#64748B" strokeWidth="1.2" />

          {[
            { m: '2m', y: 244 },
            { m: '6m', y: 285 },
            { m: '10m', y: 326 },
            { m: '14m', y: 368 }
          ].map((tick) => (
            <g key={tick.m}>
              <line
                x1="424"
                y1={tick.y}
                x2="434"
                y2={tick.y}
                stroke="#475569"
                strokeWidth="1"
              />
              <text
                x="438"
                y={tick.y + 3}
                fontSize="8"
                fontFamily="monospace"
                fill="#94A3B8"
              >
                {tick.m}
              </text>
            </g>
          ))}
        </g>

        {/* 6. INNER CAMERA FRUSTUM CONE (nDISPLAY LIVE RENDER REGION) */}
        <g pointerEvents="none">
          <polygon
            points={`${camX},${camY - 14} ${leftHitX},${frustumTopY} ${rightHitX},${frustumTopY}`}
            fill="url(#cameraFrustumGrad)"
          />
          <line
            x1={camX}
            y1={camY - 14}
            x2={leftHitX}
            y2={frustumTopY}
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="5 3"
          />
          <line
            x1={camX}
            y1={camY - 14}
            x2={rightHitX}
            y2={frustumTopY}
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="5 3"
          />
          {/* Inner Frustum Active Span Highlight on LED Wall */}
          <line
            x1={leftHitX}
            y1={frustumTopY}
            x2={rightHitX}
            y2={frustumTopY}
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
          <rect
            x={camX - 72}
            y={frustumTopY - 18}
            width="144"
            height="14"
            rx="4"
            fill="#090D16"
            stroke="#38BDF8"
            strokeWidth="0.9"
          />
          <text
            x={camX}
            y={frustumTopY - 8.5}
            textAnchor="middle"
            fontSize="7.5"
            fontFamily="monospace"
            fontWeight="bold"
            fill="#38BDF8"
          >
            nDISPLAY INNER FRUSTUM ({lensObj.fovDeg}° FOV)
          </text>
        </g>

        {/* 7. CINEMA CAMERA RIG ON MOTORIZED DOLLY */}
        <g transform={`translate(${camX}, ${camY})`}>
          {/* Dolly Base */}
          <rect
            x="-22"
            y="-8"
            width="44"
            height="22"
            rx="5"
            fill="#0F172A"
            stroke="#8B5CF6"
            strokeWidth="1.6"
          />
          {/* Matte Box & Anamorphic Lens */}
          <polygon
            points="-10,-16 10,-16 7,-8 -7,-8"
            fill="#1E293B"
            stroke="#38BDF8"
            strokeWidth="1.3"
          />
          {/* Recording Tally Light */}
          <circle
            cx="14"
            cy="-2"
            r="3.2"
            fill={isRenderPulseActive ? '#EC4899' : '#10B981'}
          />
          {/* Camera HUD Tag */}
          <rect
            x="-66"
            y="18"
            width="132"
            height="15"
            rx="4"
            fill="#090D16"
            stroke="#8B5CF6"
            strokeWidth="0.9"
          />
          <text
            x="0"
            y="28.5"
            textAnchor="middle"
            fontSize="8"
            fontFamily="monospace"
            fontWeight="bold"
            fill="#F8FAFC"
          >
            CAM A • {lensObj.label} @ {clampedDist}m
          </text>
        </g>

        {/* 8. TOP HUD STATUS HEADERS */}
        <g fontFamily="monospace" fontSize="10">
          <text x="22" y="24" fill="#8B5CF6" fontWeight="bold">
            LUMIERE STAGE 01 • {slate.name.toUpperCase()} ({slate.aspectRatio})
          </text>
          <text
            x="798"
            y="24"
            textAnchor="end"
            fill={isRenderPulseActive ? '#EC4899' : '#10B981'}
            fontWeight="bold"
          >
            {isRenderPulseActive
              ? '⚡ NEURAL DENOISE & NeRF PASS RENDERING'
              : `● GENLOCK 120FPS • ${ledWorld.nitsPeak.toUpperCase()}`}
          </text>
        </g>
      </svg>

      {/* Bottom Soundstage Telemetry Legend */}
      <div className="px-4 py-2.5 bg-[#090B12] border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block" />
            <span>270° Micro-LED Wall ({ledWorld.unrealScene})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
            <span>nDisplay Camera Frustum ({lensObj.label})</span>
          </span>
        </div>

        <span className="text-[11px] font-mono text-emerald-400">
          SMPTE 2110 Genlock • Zero Moiré Calibration Active
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 4. TRADITIONAL ON-LOCATION SHOOT VS. VIRTUAL PRODUCTION COST & DELIVERY SVG
// ============================================================================
function VirtualProductionRoiChart({
  series,
  totalSavings,
  daysSaved,
  isDaylightUI
}) {
  const W = 760;
  const H = 295;
  const padL = 68;
  const padR = 28;
  const padT = 28;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxDay = Math.max(1, series[series.length - 1]?.day || 15);
  const maxCost = Math.max(250000, ...series.map((d) => d.traditionalCost));

  const getX = (day) => padL + (day / maxDay) * plotW;
  const getY = (cost) => padT + ((maxCost - cost) / maxCost) * plotH;

  const tradPoints = series
    .map((d) => `${getX(d.day).toFixed(1)},${getY(d.traditionalCost).toFixed(1)}`)
    .join(' ');

  const vpPoints = series
    .map((d) => `${getX(d.day).toFixed(1)},${getY(d.virtualProdCost).toFixed(1)}`)
    .join(' ');

  // Shaded savings polygon between Traditional (top) and Virtual Production (bottom)
  const vpReversed = [...series]
    .reverse()
    .map((d) => `${getX(d.day).toFixed(1)},${getY(d.virtualProdCost).toFixed(1)}`)
    .join(' ');

  const savingsPolygon = `${tradPoints} ${vpReversed}`;

  return (
    <div
      className={`w-full rounded-2xl border p-4 ${
        isDaylightUI ? 'bg-white border-slate-200' : 'bg-[#080A11] border-slate-800'
      }`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Traditional On-Location Shoot vs Virtual Production Cumulative Cost Curve"
      >
        <defs>
          <linearGradient id="lumiereSavingsArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.30)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0.08)" />
          </linearGradient>
        </defs>

        {/* Horizontal Cost Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = padT + t * plotH;
          const costVal = maxCost * (1 - t);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={isDaylightUI ? '#E2E8F0' : '#1E293B'}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fontFamily="monospace"
                fill={isDaylightUI ? '#475569' : '#94A3B8'}
              >
                {formatCompactMillions(costVal)}
              </text>
            </g>
          );
        })}

        {/* Savings Delta Shaded Envelope */}
        <polygon points={savingsPolygon} fill="url(#lumiereSavingsArea)" />

        {/* Traditional On-Location Shoot Curve (Rose Magenta Dashed) */}
        <polyline
          fill="none"
          stroke="#EC4899"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          points={tradPoints}
        />

        {/* Virtual Production + Cloud GPU Curve (Emerald) */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={vpPoints}
        />

        {/* X-Axis Day Markers */}
        {series
          .filter((d, idx) => idx === 0 || idx === series.length - 1 || idx % Math.max(1, Math.floor(series.length / 5)) === 0)
          .map((d) => (
            <g key={d.day}>
              <circle
                cx={getX(d.day)}
                cy={getY(d.virtualProdCost)}
                r="4"
                fill="#10B981"
                stroke={isDaylightUI ? '#FFFFFF' : '#06070B'}
                strokeWidth="1.5"
              />
              <text
                x={getX(d.day)}
                y={H - 14}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fill={isDaylightUI ? '#475569' : '#94A3B8'}
              >
                Day {d.day}
              </text>
            </g>
          ))}

        {/* Savings Summary Pill inside Plot */}
        <g>
          <rect
            x={padL + 14}
            y={padT + 8}
            width="235"
            height="24"
            rx="6"
            fill="rgba(139, 92, 246, 0.92)"
          />
          <text
            x={padL + 131}
            y={padT + 23.5}
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill="#FFFFFF"
          >
            Net Savings: {formatCompactMillions(totalSavings)} ({daysSaved} Days Faster)
          </text>
        </g>
      </svg>

      {/* Chart Legend Strip */}
      <div className="mt-2 pt-2 border-t border-slate-800/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-semibold text-rose-500">
            <span className="w-3 h-0.5 bg-rose-500 inline-block" />
            <span>Traditional On-Location Shoot</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-emerald-500">
            <span className="w-3 h-0.5 bg-emerald-500 inline-block" />
            <span>LumiereStage LED + Cloud GPU</span>
          </span>
        </div>

        <span className="font-mono text-[11px] text-violet-400">
          Includes Location Travel, Permits &amp; Post-VFX
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 5. ACES RGB LIFT / GAMMA / GAIN WAVEFORM & EXPOSURE CURVE SVG
// ============================================================================
function AcesColorWaveformSVG({
  activeLut,
  liftOffset,
  gammaOffset,
  gainOffset,
  isDaylightUI
}) {
  const W = 740;
  const H = 260;
  const padL = 52;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const generateChannelPath = (channelMult, phaseShift) => {
    const pts = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (shadows) .. 1 (highlights)
      const x = padL + t * plotW;

      // Apply Lift (shadows), Gamma (midtones), Gain (highlights)
      const liftTerm = (liftOffset / 100) * (1 - t) * 0.45;
      const gammaTerm = (gammaOffset / 100) * Math.sin(Math.PI * t) * 0.5;
      const gainTerm = (gainOffset / 100) * t * 0.55;
      const harmonic = Math.sin(t * Math.PI * 3 + phaseShift) * 0.04;

      const rawY = (t * channelMult + liftTerm + gammaTerm + gainTerm + harmonic) * 100;
      const clampedIre = Math.max(2, Math.min(98, rawY));
      const y = padT + ((100 - clampedIre) / 100) * plotH;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const redPath = generateChannelPath(activeLut.redGain, 0.2);
  const greenPath = generateChannelPath(activeLut.greenGain, 1.1);
  const bluePath = generateChannelPath(activeLut.blueGain, 2.0);

  return (
    <div
      className={`w-full rounded-2xl border p-4 ${
        isDaylightUI ? 'bg-white border-slate-200' : 'bg-[#080A11] border-slate-800'
      }`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="ACEScct RGB Lift Gamma Gain Waveform and Exposure Curve"
      >
        {/* IRE Horizontal Graticule Lines */}
        {[0, 25, 50, 75, 100].map((ire) => {
          const y = padT + ((100 - ire) / 100) * plotH;
          return (
            <g key={ire}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={isDaylightUI ? '#E2E8F0' : '#1E293B'}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9"
                fontFamily="monospace"
                fill={isDaylightUI ? '#475569' : '#94A3B8'}
              >
                {ire} IRE
              </text>
            </g>
          );
        })}

        {/* Linear Unity Reference Line */}
        <line
          x1={padL}
          y1={padT + plotH}
          x2={W - padR}
          y2={padT}
          stroke="#475569"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* RGB Curves */}
        <polyline fill="none" stroke="#F43F5E" strokeWidth="2.6" points={redPath} />
        <polyline fill="none" stroke="#10B981" strokeWidth="2.6" points={greenPath} />
        <polyline fill="none" stroke="#38BDF8" strokeWidth="2.6" points={bluePath} />

        {/* Bottom Tonal Zone Labels */}
        {[
          { x: padL + plotW * 0.12, label: 'SHADOWS (LIFT)' },
          { x: padL + plotW * 0.5, label: 'MIDTONES (GAMMA)' },
          { x: padL + plotW * 0.88, label: 'HIGHLIGHTS (GAIN)' }
        ].map((zone) => (
          <text
            key={zone.label}
            x={zone.x}
            y={H - 10}
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fill={isDaylightUI ? '#475569' : '#94A3B8'}
          >
            {zone.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// 6. MAIN APPLICATION COMPONENT: LUMIERESTAGE OS
// ============================================================================
export default function App() {
  const initialStored = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          themeMode: parsed.themeMode === 'daylight' ? 'daylight' : 'dark',
          selectedSlateId: PRODUCTION_SLATES.some((s) => s.id === parsed.selectedSlateId)
            ? parsed.selectedSlateId
            : 'chronos',
          ledWorldId: LED_BACKDROP_WORLDS.some((w) => w.id === parsed.ledWorldId)
            ? parsed.ledWorldId
            : 'neo-tokyo',
          dollyDistanceM:
            typeof parsed.dollyDistanceM === 'number' ? parsed.dollyDistanceM : 6,
          lensFocalMm:
            ANAMORPHIC_LENSES.some((l) => l.mm === parsed.lensFocalMm)
              ? parsed.lensFocalMm
              : 35,
          lightingPresetId: LIGHTING_PRESETS.some((p) => p.id === parsed.lightingPresetId)
            ? parsed.lightingPresetId
            : 'cyber-rim',
          shootingDays:
            typeof parsed.shootingDays === 'number' ? parsed.shootingDays : 18,
          resolutionTierIdx:
            typeof parsed.resolutionTierIdx === 'number' ? parsed.resolutionTierIdx : 3,
          gpuNodesAllocated:
            typeof parsed.gpuNodesAllocated === 'number' ? parsed.gpuNodesAllocated : 64,
          neuralUpscalePct:
            typeof parsed.neuralUpscalePct === 'number' ? parsed.neuralUpscalePct : 85
        };
      }
    } catch {
      // Fallback cleanly
    }
    return {
      themeMode: 'dark',
      selectedSlateId: 'chronos',
      ledWorldId: 'neo-tokyo',
      dollyDistanceM: 6,
      lensFocalMm: 35,
      lightingPresetId: 'cyber-rim',
      shootingDays: 18,
      resolutionTierIdx: 3,
      gpuNodesAllocated: 64,
      neuralUpscalePct: 85
    };
  }, []);

  // Top Soundstage Header & Navigation State
  const [activeTab, setActiveTab] = useState('stage'); // 'stage' | 'roi' | 'color' | 'dailies'
  const [themeMode, setThemeMode] = useState(initialStored.themeMode);
  const [selectedSlateId, setSelectedSlateId] = useState(initialStored.selectedSlateId);
  const [isRenderPulseActive, setIsRenderPulseActive] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [toastBanner, setToastBanner] = useState('');

  // Module 1: Curved LED-Volume Stage & Camera Frustum Controls
  const [ledWorldId, setLedWorldId] = useState(initialStored.ledWorldId);
  const [dollyDistanceM, setDollyDistanceM] = useState(initialStored.dollyDistanceM);
  const [lensFocalMm, setLensFocalMm] = useState(initialStored.lensFocalMm);
  const [lightingPresetId, setLightingPresetId] = useState(initialStored.lightingPresetId);
  const [dailiesTakes, setDailiesTakes] = useState(INITIAL_DAILIES_TAKES);
  const [selectedTakeId, setSelectedTakeId] = useState(null);
  const renderTimerRef = useRef(null);

  // Module 2: Cloud GPU Render Farm & Virtual Production ROI Simulator
  const [shootingDays, setShootingDays] = useState(initialStored.shootingDays);
  const [resolutionTierIdx, setResolutionTierIdx] = useState(initialStored.resolutionTierIdx);
  const [gpuNodesAllocated, setGpuNodesAllocated] = useState(initialStored.gpuNodesAllocated);
  const [neuralUpscalePct, setNeuralUpscalePct] = useState(initialStored.neuralUpscalePct);

  // Module 3: ACES Color Grading, LUT & Audio-Sync Mixer
  const [selectedLutId, setSelectedLutId] = useState('kodak-2383');
  const [liftOffset, setLiftOffset] = useState(-4);
  const [gammaOffset, setGammaOffset] = useState(6);
  const [gainOffset, setGainOffset] = useState(8);
  const [atmosStems, setAtmosStems] = useState(INITIAL_ATMOS_STEMS);

  // Module 4: Production Shot List, VFX Assets & Delivery Ledger
  const [shotStatusFilter, setShotStatusFilter] = useState('All');
  const [shotCodecFilter, setShotCodecFilter] = useState('All Codecs');
  const [shotSearch, setShotSearch] = useState('');
  const [isBookStageModalOpen, setIsBookStageModalOpen] = useState(false);
  const [stageBookingForm, setStageBookingForm] = useState({
    studioName: '',
    producerEmail: '',
    stagePackage: 'Stage 01 • 270° 8K Micro-LED + 64x H100 Pod',
    shootWindow: 'Q1 2027 • 14 Shooting Days'
  });
  const [stageBookingSubmitted, setStageBookingSubmitted] = useState(false);

  // Persist user studio settings in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeMode,
          selectedSlateId,
          ledWorldId,
          dollyDistanceM,
          lensFocalMm,
          lightingPresetId,
          shootingDays,
          resolutionTierIdx,
          gpuNodesAllocated,
          neuralUpscalePct
        })
      );
    } catch {
      // Ignore storage quota warnings
    }
  }, [
    themeMode,
    selectedSlateId,
    ledWorldId,
    dollyDistanceM,
    lensFocalMm,
    lightingPresetId,
    shootingDays,
    resolutionTierIdx,
    gpuNodesAllocated,
    neuralUpscalePct
  ]);

  // Clear toast banner automatically
  useEffect(() => {
    if (!toastBanner) return;
    const t = setTimeout(() => setToastBanner(''), 3400);
    return () => clearTimeout(t);
  }, [toastBanner]);

  // Cleanup render timer on unmount
  useEffect(() => {
    return () => {
      if (renderTimerRef.current) clearInterval(renderTimerRef.current);
    };
  }, []);

  const isDaylightUI = themeMode === 'daylight';

  const currentSlate = useMemo(
    () => PRODUCTION_SLATES.find((s) => s.id === selectedSlateId) || PRODUCTION_SLATES[0],
    [selectedSlateId]
  );

  const currentLedWorld = useMemo(
    () => LED_BACKDROP_WORLDS.find((w) => w.id === ledWorldId) || LED_BACKDROP_WORLDS[0],
    [ledWorldId]
  );

  const currentLens = useMemo(
    () => ANAMORPHIC_LENSES.find((l) => l.mm === lensFocalMm) || ANAMORPHIC_LENSES[1],
    [lensFocalMm]
  );

  const currentLighting = useMemo(
    () => LIGHTING_PRESETS.find((p) => p.id === lightingPresetId) || LIGHTING_PRESETS[2],
    [lightingPresetId]
  );

  const currentLut = useMemo(
    () => LUT_PRESETS.find((l) => l.id === selectedLutId) || LUT_PRESETS[0],
    [selectedLutId]
  );

  const currentResTier = RESOLUTION_TIERS[resolutionTierIdx] || RESOLUTION_TIERS[3];

  const selectedTake = useMemo(
    () => dailiesTakes.find((t) => t.id === selectedTakeId) || null,
    [dailiesTakes, selectedTakeId]
  );

  // ==========================================================================
  // LIVE PRODUCTION TELEMETRY & VIRTUAL PRODUCTION ROI CALCULATIONS
  // ==========================================================================
  const studioTelemetry = useMemo(() => {
    const fpsValue = currentResTier.label.includes('120fps')
      ? 120
      : currentResTier.label.includes('60fps')
      ? 60
      : 24;

    const lensComputeLoad = currentLens.mm === 24 ? 1.12 : currentLens.mm === 35 ? 1.0 : 0.92;
    const latencyMs = Number(
      Math.max(
        4.2,
        currentSlate.baseLatencyMs *
          lensComputeLoad *
          (1.18 - (gpuNodesAllocated / 128) * 0.28) *
          (isRenderPulseActive ? 1.06 : 1.0)
      ).toFixed(1)
    );

    const tflopsNeuralDenoise = Number(
      (
        (gpuNodesAllocated / 64) *
        4.2 *
        currentResTier.computeMult *
        (0.75 + (neuralUpscalePct / 100) * 0.4) *
        (isRenderPulseActive ? 1.28 : 1.0)
      ).toFixed(1)
    );

    // Location Shoot vs. LED-Volume Cost Economics
    const dailyTraditionalCost = 148000 * currentResTier.computeMult;
    const dailyVirtualProdCost =
      62000 +
      gpuNodesAllocated * 310 +
      (100 - neuralUpscalePct) * 280;

    const totalTraditionalCost = dailyTraditionalCost * shootingDays;
    const totalVirtualProdCost = dailyVirtualProdCost * shootingDays + 185000; // Initial UE5 stage prep
    const netLocationSavings = Math.max(240000, totalTraditionalCost - totalVirtualProdCost);

    const turnaroundFasterPct = Math.min(
      88,
      Math.round(
        currentSlate.baseTurnaroundPct * 0.65 +
          (neuralUpscalePct / 100) * 24 +
          (gpuNodesAllocated / 128) * 12
      )
    );

    const daysSaved = Math.max(2, Math.round(shootingDays * (turnaroundFasterPct / 100) * 0.55));
    const carbonReducedTons = Math.round(shootingDays * 14.2);
    const renderHoursSaved = Math.round(
      shootingDays * 38 * (neuralUpscalePct / 100) * (gpuNodesAllocated / 48)
    );

    return {
      fpsValue,
      latencyMs,
      gpuNodesAllocated,
      tflopsNeuralDenoise,
      netLocationSavings,
      turnaroundFasterPct,
      daysSaved,
      carbonReducedTons,
      renderHoursSaved,
      dailyTraditionalCost,
      dailyVirtualProdCost
    };
  }, [
    currentResTier,
    currentLens.mm,
    currentSlate,
    gpuNodesAllocated,
    isRenderPulseActive,
    neuralUpscalePct,
    shootingDays
  ]);

  // Module 2: Traditional Shoot vs. Virtual Production Cumulative Cost Series
  const roiCostSeries = useMemo(() => {
    const series = [];
    const steps = Math.min(15, shootingDays);
    for (let i = 0; i <= steps; i++) {
      const day = Math.round((i / steps) * shootingDays);
      series.push({
        day,
        traditionalCost: studioTelemetry.dailyTraditionalCost * day,
        virtualProdCost:
          (day === 0 ? 185000 : 185000 + studioTelemetry.dailyVirtualProdCost * day)
      });
    }
    return series;
  }, [
    shootingDays,
    studioTelemetry.dailyTraditionalCost,
    studioTelemetry.dailyVirtualProdCost
  ]);

  // Module 4: Filtered Shot & VFX Delivery Ledger
  const filteredShots = useMemo(() => {
    return SHOT_DELIVERY_LEDGER.filter((row) => {
      const matchesStatus = shotStatusFilter === 'All' || row.status === shotStatusFilter;
      const matchesCodec =
        shotCodecFilter === 'All Codecs' || row.codec === shotCodecFilter;
      const q = shotSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.scene.toLowerCase().includes(q) ||
        row.vfxAsset.toLowerCase().includes(q);
      return matchesStatus && matchesCodec && matchesQuery;
    });
  }, [shotStatusFilter, shotCodecFilter, shotSearch]);

  // ==========================================================================
  // INTERACTION HANDLERS
  // ==========================================================================
  const handleTriggerNeuralRender = () => {
    if (isRenderPulseActive) return;
    setIsRenderPulseActive(true);
    const newId = `TAKE-NR-${Math.floor(10 + Math.random() * 89)}`;
    const newTake = {
      id: newId,
      title: `Scene 22X • Neural Pass`,
      subtitle: `${currentLedWorld.name} • 8K AI Denoise & NeRF`,
      timecode: '02:34:18:21',
      cameraRig: `ARRI Alexa 65 • ${currentLens.label} Anamorphic`,
      codec: currentResTier.label.includes('8K') ? '8K ProRes 4444 XQ' : '6K EXR Sequence',
      status: 'Neural Rendering',
      progressPct: 18,
      lutApplied: currentLut.name
    };

    setDailiesTakes((prev) => [newTake, ...prev.slice(0, 6)]);
    setToastBanner(`Neural Render initiated on ${gpuNodesAllocated}x H100 GPUs (${newId})`);

    if (renderTimerRef.current) clearInterval(renderTimerRef.current);
    renderTimerRef.current = setInterval(() => {
      setDailiesTakes((prev) => {
        let done = false;
        const updated = prev.map((t) => {
          if (t.id !== newId) return t;
          const nextPct = Math.min(100, t.progressPct + 21);
          if (nextPct >= 100) done = true;
          return {
            ...t,
            progressPct: nextPct,
            status: nextPct >= 100 ? 'Circle Take' : `Rendering ${nextPct}%`
          };
        });
        if (done) {
          clearInterval(renderTimerRef.current);
          setIsRenderPulseActive(false);
          setToastBanner(`${newId} 8K Neural Render synced to Camera-to-Cloud`);
        }
        return updated;
      });
    }, 280);
  };

  const handleApproveTake = (takeId) => {
    setDailiesTakes((prev) =>
      prev.map((t) => (t.id === takeId ? { ...t, status: 'Circle Take' } : t))
    );
    setToastBanner(`${takeId} marked as Director Circle Take`);
  };

  const handleReRenderTake = (takeId) => {
    setDailiesTakes((prev) =>
      prev.map((t) =>
        t.id === takeId ? { ...t, status: 'Circle Take', subtitle: '8K AI Upscale Re-Verified' } : t
      )
    );
    setToastBanner(`${takeId} re-rendered with 16-bit ACEScct neural denoise`);
  };

  const applyRoiPreset = (preset) => {
    if (preset === 'blockbuster') {
      setShootingDays(38);
      setResolutionTierIdx(3); // 8K 120fps
      setGpuNodesAllocated(112);
      setNeuralUpscalePct(92);
    } else if (preset === 'commercial') {
      setShootingDays(7);
      setResolutionTierIdx(2); // 6K 60fps
      setGpuNodesAllocated(48);
      setNeuralUpscalePct(80);
    } else if (preset === 'indie') {
      setShootingDays(12);
      setResolutionTierIdx(0); // 4K 24fps
      setGpuNodesAllocated(24);
      setNeuralUpscalePct(95);
    }
  };

  const handleSelectLut = (lut) => {
    setSelectedLutId(lut.id);
    setLiftOffset(lut.lift);
    setGammaOffset(lut.gamma);
    setGainOffset(lut.gain);
  };

  const toggleAtmosStemMute = (stemId) => {
    setAtmosStems((prev) =>
      prev.map((s) => (s.id === stemId ? { ...s, muted: !s.muted } : s))
    );
  };

  const handleExportShotLogCsv = () => {
    const rows = [
      ['LUMIERESTAGE OS — CAMERA-TO-CLOUD SHOT LOG & VIRTUAL PRODUCTION LEDGER'],
      ['Production Slate', currentSlate.shortLabel],
      ['Active LED World', currentLedWorld.name],
      ['Camera Optics', `${currentLens.label} Anamorphic @ ${dollyDistanceM}m Dolly`],
      ['Location Shoot Savings', formatCurrency(studioTelemetry.netLocationSavings)],
      [],
      ['Shot ID', 'Scene Description', 'LED / VFX Pipeline Asset', 'Codec & Resolution', 'Frames', 'Status', 'Delivery Target'],
      ...SHOT_DELIVERY_LEDGER.map((s) => [
        s.id,
        `"${s.scene.replace(/"/g, '""')}"`,
        `"${s.vfxAsset.replace(/"/g, '""')}"`,
        s.codec,
        `"${s.frames.replace(/"/g, '""')}"`,
        s.status,
        `"${s.deliveryTarget.replace(/"/g, '""')}"`
      ])
    ];

    const csvText = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LumiereStage-${currentSlate.code}-ShotLog.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastBanner('Camera-to-Cloud Shot Log (.CSV) downloaded');
  };

  const handleBookStageSubmit = (e) => {
    e.preventDefault();
    setStageBookingSubmitted(true);
    setToastBanner(`LED Soundstage hold confirmed for ${stageBookingForm.studioName}`);
  };

  // Theme Class Helpers
  const pageBg = isDaylightUI ? 'bg-[#F8FAFC] text-slate-900' : 'bg-[#06070B] text-slate-100';
  const headerBg = isDaylightUI
    ? 'bg-white/95 border-slate-200'
    : 'bg-[#06070B]/90 border-slate-800/90';
  const cardBg = isDaylightUI
    ? 'bg-white border-slate-200 shadow-sm'
    : 'bg-[#0D1018] border-slate-800/90 shadow-xl';
  const subPanelBg = isDaylightUI
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#080A11] border-slate-800/80';
  const mutedText = isDaylightUI ? 'text-slate-500' : 'text-slate-400';

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 overflow-x-hidden flex flex-col ${pageBg}`}
    >
      {/* Toast Notification Banner */}
      {toastBanner && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-violet-600 text-white text-xs sm:text-sm font-semibold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastBanner}</span>
        </div>
      )}

      {/* ====================================================================
          TOP SOUNDSTAGE HEADER BAR
         ==================================================================== */}
      <header className={`sticky top-0 z-30 w-full border-b backdrop-blur-xl ${headerBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Crest + Production Slate Selector */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                  isDaylightUI
                    ? 'bg-violet-50 border-violet-300 text-violet-600'
                    : 'bg-violet-500/15 border-violet-500/40 text-violet-400'
                }`}
              >
                <Clapperboard className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base tracking-tight block leading-none">
                  LumiereStage OS
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${mutedText}`}
                >
                  AI Spatial Cinema &amp; LED Studio
                </span>
              </div>
            </div>

            <select
              aria-label="Select Production Slate"
              value={selectedSlateId}
              onChange={(e) => setSelectedSlateId(e.target.value)}
              className={`pl-3 pr-8 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer focus:outline-none ${
                isDaylightUI
                  ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-violet-500'
                  : 'bg-[#0D1018] border-slate-700 text-slate-100 hover:border-violet-500/60'
              }`}
            >
              {PRODUCTION_SLATES.map((sl) => (
                <option key={sl.id} value={sl.id}>
                  {sl.shortLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Right: Trigger Neural Render, Daylight/Dark Toggle & ? Guide */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTriggerNeuralRender}
              disabled={isRenderPulseActive}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-500 disabled:opacity-70 text-white shadow-md shadow-violet-500/25 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isRenderPulseActive ? 'animate-spin' : ''}`} />
              <span>{isRenderPulseActive ? 'Neural Rendering...' : 'Trigger Neural Render'}</span>
            </button>

            <button
              type="button"
              onClick={() => setThemeMode((t) => (t === 'dark' ? 'daylight' : 'dark'))}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0D1018] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              {isDaylightUI ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Cinema Obsidian</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Studio Daylight</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  : 'bg-[#0D1018] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
              <span>? Guide</span>
            </button>
          </div>
        </div>

        {/* Navigation Pills Bar */}
        <div
          className={`border-t ${
            isDaylightUI
              ? 'border-slate-200/80 bg-slate-50/90'
              : 'border-slate-800/80 bg-[#080A11]/90'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center gap-2">
            {[
              { id: 'stage', label: '01. LED-Volume Stage', icon: Video },
              { id: 'roi', label: '02. GPU Render ROI Sim', icon: Gauge },
              { id: 'color', label: '03. Color & LUT Pipeline', icon: Palette },
              { id: 'dailies', label: '04. Shot Dailies & Export', icon: Film }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-500/20'
                      : isDaylightUI
                      ? 'text-slate-600 hover:bg-slate-200/70'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN SOUNDSTAGE WORKSPACE
         ==================================================================== */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex-1 flex flex-col gap-5">
        {/* TOP 4 LIVE PRODUCTION KPI CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* KPI 1: Real-Time Frame Sync */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Real-Time Frame Sync
              </span>
              <Aperture className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-500">
              {studioTelemetry.fpsValue} FPS Genlock
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              {studioTelemetry.latencyMs} ms nDisplay Latency
            </p>
          </div>

          {/* KPI 2: Active H100 Cluster Load */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Active H100 Cluster Load
              </span>
              <Cpu className="w-4 h-4 text-violet-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-violet-400">
              {studioTelemetry.gpuNodesAllocated} GPUs Online
            </p>
            <p className="text-xs text-sky-400 font-medium mt-1">
              {studioTelemetry.tflopsNeuralDenoise} TFLOPS Neural Denoise
            </p>
          </div>

          {/* KPI 3: Location Shoot Savings */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Location Shoot Savings
              </span>
              <Sparkles className="w-4 h-4 text-pink-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-pink-500">
              {formatCompactMillions(studioTelemetry.netLocationSavings)} Saved
            </p>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              {studioTelemetry.turnaroundFasterPct}% Faster Turnaround
            </p>
          </div>

          {/* KPI 4: Color Pipeline Precision */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Color Pipeline Precision
              </span>
              <Palette className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight">
              ACEScct 16-Bit
            </p>
            <p className="text-xs text-sky-400 font-medium mt-1">
              {currentLut.gamutPct}% DCI-P3 Gamut • {currentLut.name}
            </p>
          </div>
        </section>

        {/* ==================================================================
            MODULE 1: INTERACTIVE CURVED LED-VOLUME STAGE & CAMERA FRUSTUM
           ================================================================== */}
        {activeTab === 'stage' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left/Center (8 Cols): Curved LED-Volume SVG & Stage/Camera Controls */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className={`rounded-3xl p-4 sm:p-5 border ${cardBg}`}>
                {/* Virtual LED Backdrop World Selector */}
                <div className="mb-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                      Virtual LED Backdrop World (UE5.5 nDisplay)
                    </span>
                    <span className={`text-[11px] font-mono ${mutedText}`}>
                      {currentLedWorld.subtitle}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {LED_BACKDROP_WORLDS.map((world) => {
                      const active = world.id === ledWorldId;
                      return (
                        <button
                          key={world.id}
                          type="button"
                          onClick={() => setLedWorldId(world.id)}
                          className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                            active
                              ? 'bg-violet-600 border-violet-500 text-white font-bold shadow-md shadow-violet-500/20'
                              : isDaylightUI
                              ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-violet-400'
                              : 'bg-[#080A11] border-slate-700 text-slate-200 hover:border-violet-400/60'
                          }`}
                        >
                          {world.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Curved 270° LED-Volume Soundstage SVG */}
                <LedVolumeStageSVG
                  slate={currentSlate}
                  ledWorld={currentLedWorld}
                  dollyDistanceM={dollyDistanceM}
                  lensObj={currentLens}
                  lightingPreset={currentLighting}
                  isRenderPulseActive={isRenderPulseActive}
                  isDaylightUI={isDaylightUI}
                />

                {/* Stage Camera Dolly, Anamorphic Lens & Volumetric Lighting Controls */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
                  {/* Camera Dolly Distance Slider */}
                  <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Camera Dolly Distance</span>
                      <span className="font-mono text-sky-400">
                        {dollyDistanceM}m ({dollyDistanceM <= 4 ? 'Close-Up' : dollyDistanceM >= 11 ? 'Wide Master' : 'Medium'})
                      </span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={14}
                      step={1}
                      value={dollyDistanceM}
                      onChange={(e) => setDollyDistanceM(Number(e.target.value))}
                      className="w-full accent-sky-400 cursor-pointer"
                    />
                  </div>

                  {/* Anamorphic Lens Focal Length Pills */}
                  <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Anamorphic Lens</span>
                      <span className="font-mono text-violet-400">{currentLens.desc}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {ANAMORPHIC_LENSES.map((lens) => (
                        <button
                          key={lens.mm}
                          type="button"
                          onClick={() => setLensFocalMm(lens.mm)}
                          className={`py-1.5 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer ${
                            lensFocalMm === lens.mm
                              ? 'bg-sky-500 border-sky-400 text-slate-950'
                              : isDaylightUI
                              ? 'bg-white border-slate-300 text-slate-700'
                              : 'bg-[#0D1018] border-slate-700 text-slate-300'
                          }`}
                        >
                          {lens.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Volumetric Key & Rim Light Kelvin/Color */}
                  <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span>Volumetric Key &amp; Rim</span>
                      <span className="font-mono text-pink-500">
                        {currentLighting.kelvin.split(' ')[0]}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {LIGHTING_PRESETS.map((light) => (
                        <button
                          key={light.id}
                          type="button"
                          onClick={() => setLightingPresetId(light.id)}
                          className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border truncate transition cursor-pointer ${
                            lightingPresetId === light.id
                              ? 'bg-pink-600 border-pink-500 text-white'
                              : isDaylightUI
                              ? 'bg-white border-slate-300 text-slate-700'
                              : 'bg-[#0D1018] border-slate-700 text-slate-300'
                          }`}
                        >
                          {light.label.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right (4 Cols): Live Camera-to-Cloud Dailies Stream */}
            <div className={`lg:col-span-4 rounded-3xl p-5 border flex flex-col gap-3 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Frame.io Camera-to-Cloud Live Sync
                  </span>
                  <h2 className="text-base font-bold mt-0.5">Live Dailies &amp; Neural Passes</h2>
                </div>
                <Camera className="w-4 h-4 text-sky-400" />
              </div>

              <div className="space-y-2.5 max-h-[470px] overflow-y-auto pr-1">
                {dailiesTakes.map((take) => {
                  const isSelected = selectedTakeId === take.id;
                  const statusBadge =
                    take.status === 'Circle Take'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                      : take.status.startsWith('Rendering')
                      ? 'bg-pink-500/15 border-pink-500/40 text-pink-500'
                      : 'bg-sky-500/15 border-sky-400/40 text-sky-400';

                  return (
                    <button
                      key={take.id}
                      type="button"
                      onClick={() => setSelectedTakeId(take.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                        isSelected
                          ? 'border-violet-400 bg-violet-500/10'
                          : `${subPanelBg} hover:border-violet-400/45`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold truncate">{take.title}</span>
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border shrink-0 ${statusBadge}`}
                        >
                          {take.status}
                        </span>
                      </div>

                      <p className={`text-[11px] mt-1 truncate ${mutedText}`}>{take.subtitle}</p>

                      {take.progressPct < 100 && (
                        <div className="w-full h-1.5 rounded-full bg-slate-700/40 overflow-hidden mt-2">
                          <div
                            className="h-full bg-pink-500 transition-all duration-200"
                            style={{ width: `${take.progressPct}%` }}
                          />
                        </div>
                      )}

                      <div
                        className={`flex items-center justify-between text-[10px] font-mono mt-2 ${mutedText}`}
                      >
                        <span>TC {take.timecode}</span>
                        <span className="text-violet-400 font-semibold">{take.codec}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 2: CLOUD GPU RENDER FARM & VIRTUAL PRODUCTION ROI SIMULATOR
           ================================================================== */}
        {activeTab === 'roi' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (5 Cols): Presets & 4 Studio Compute/Economics Sliders */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                    Studio Economics &amp; Render Compute Lab
                  </span>
                  <Sliders className="w-4 h-4 text-violet-400" />
                </div>

                {/* 3 One-Click Presets */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[
                    { id: 'blockbuster', label: 'Blockbuster Feature' },
                    { id: 'commercial', label: 'Commercial Sprint' },
                    { id: 'indie', label: 'Indie AI Film' }
                  ].map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyRoiPreset(preset.id)}
                      className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                        isDaylightUI
                          ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-violet-500 hover:bg-violet-50'
                          : 'bg-[#080A11] border-slate-700 text-slate-200 hover:border-violet-400/60 hover:bg-violet-500/10'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Interactive Sliders */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Shooting Days on LED Stage</span>
                    <span className="font-mono text-sky-400">{shootingDays} days</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={45}
                    step={1}
                    value={shootingDays}
                    onChange={(e) => setShootingDays(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Output Resolution &amp; Frame Rate</span>
                    <span className="font-mono text-emerald-500">{currentResTier.label}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    step={1}
                    value={resolutionTierIdx}
                    onChange={(e) => setResolutionTierIdx(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>Cloud H100 GPU Nodes Allocated</span>
                    <span className="font-mono text-violet-400">{gpuNodesAllocated} GPUs</span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={128}
                    step={8}
                    value={gpuNodesAllocated}
                    onChange={(e) => setGpuNodesAllocated(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span>AI Neural Upscale &amp; NeRF Cache</span>
                    <span className="font-mono text-pink-500">{neuralUpscalePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    step={5}
                    value={neuralUpscalePct}
                    onChange={(e) => setNeuralUpscalePct(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Carbon & Render Hours Summary Box */}
              <div className={`p-4 rounded-2xl border space-y-2 ${subPanelBg}`}>
                <div className="flex justify-between text-xs">
                  <span className={mutedText}>Carbon Travel Emissions Avoided</span>
                  <span className="font-mono font-bold text-emerald-500">
                    -{studioTelemetry.carbonReducedTons} tCO₂e
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className={mutedText}>Post-Production Render Hours Saved</span>
                  <span className="font-mono font-bold text-violet-400">
                    {studioTelemetry.renderHoursSaved.toLocaleString()} GPU-hrs
                  </span>
                </div>
              </div>
            </div>

            {/* Right (7 Cols): Traditional On-Location Shoot vs. Virtual Production Curve */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    Production Budget &amp; Schedule Acceleration Curve
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Traditional On-Location Shoot vs. Virtual Production Cost
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-500/15 border border-violet-400/40 text-violet-400">
                  {studioTelemetry.turnaroundFasterPct}% Faster Wrap
                </span>
              </div>

              <VirtualProductionRoiChart
                series={roiCostSeries}
                totalSavings={studioTelemetry.netLocationSavings}
                daysSaved={studioTelemetry.daysSaved}
                isDaylightUI={isDaylightUI}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Net Production Savings
                  </p>
                  <p className="text-lg font-bold text-emerald-500 mt-1">
                    {formatCompactMillions(studioTelemetry.netLocationSavings)}
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Travel Carbon Reduction
                  </p>
                  <p className="text-lg font-bold text-sky-400 mt-1">
                    {studioTelemetry.carbonReducedTons} Tons CO₂
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Render Hours Saved
                  </p>
                  <p className="text-lg font-bold text-violet-400 mt-1">
                    {studioTelemetry.renderHoursSaved.toLocaleString()} Hrs
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 3: ACES COLOR GRADING, LUT & AUDIO-SYNC MIXER
           ================================================================== */}
        {activeTab === 'color' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (7 Cols): Film Look LUT Presets, Lift/Gamma/Gain & RGB Waveform */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                    ACEScct 16-Bit Color Science &amp; Live CDL
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Real-Time Color Grade &amp; Exposure Curve Controller
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-sky-500/15 border border-sky-400/40 text-sky-400">
                  {currentLut.gamutPct}% DCI-P3
                </span>
              </div>

              {/* 4 Film Look Presets */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {LUT_PRESETS.map((lut) => {
                  const active = lut.id === selectedLutId;
                  return (
                    <button
                      key={lut.id}
                      type="button"
                      onClick={() => handleSelectLut(lut)}
                      className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                        active
                          ? 'bg-violet-600 border-violet-500 text-white font-bold'
                          : `${subPanelBg} hover:border-violet-400/50`
                      }`}
                    >
                      {lut.name}
                    </button>
                  );
                })}
              </div>

              <p className={`text-xs ${mutedText}`}>{currentLut.desc}</p>

              {/* RGB Lift/Gamma/Gain SVG Waveform */}
              <AcesColorWaveformSVG
                activeLut={currentLut}
                liftOffset={liftOffset}
                gammaOffset={gammaOffset}
                gainOffset={gainOffset}
                isDaylightUI={isDaylightUI}
              />

              {/* Lift / Gamma / Gain Interactive Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-3 rounded-2xl border ${subPanelBg}`}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Lift (Shadows)</span>
                    <span className="font-mono text-sky-400">{liftOffset > 0 ? `+${liftOffset}` : liftOffset}</span>
                  </div>
                  <input
                    type="range"
                    min={-25}
                    max={25}
                    value={liftOffset}
                    onChange={(e) => setLiftOffset(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div className={`p-3 rounded-2xl border ${subPanelBg}`}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Gamma (Midtones)</span>
                    <span className="font-mono text-emerald-500">{gammaOffset > 0 ? `+${gammaOffset}` : gammaOffset}</span>
                  </div>
                  <input
                    type="range"
                    min={-25}
                    max={25}
                    value={gammaOffset}
                    onChange={(e) => setGammaOffset(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div className={`p-3 rounded-2xl border ${subPanelBg}`}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Gain (Highlights)</span>
                    <span className="font-mono text-rose-500">{gainOffset > 0 ? `+${gainOffset}` : gainOffset}</span>
                  </div>
                  <input
                    type="range"
                    min={-25}
                    max={25}
                    value={gainOffset}
                    onChange={(e) => setGainOffset(Number(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right (5 Cols): Spatial Dolby Atmos Stem Meters */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-pink-500">
                    SMPTE 2110-30 Timecode Audio Bus
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    Spatial Dolby Atmos Stem Meters
                  </h2>
                </div>
                <Volume2 className="w-5 h-5 text-pink-500" />
              </div>

              <div className="space-y-3">
                {atmosStems.map((stem) => {
                  const meterWidthPct = stem.muted
                    ? 0
                    : Math.max(15, Math.min(96, Math.round((24 + stem.db) * 4.5)));

                  return (
                    <div key={stem.id} className={`p-4 rounded-2xl border ${subPanelBg}`}>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div>
                          <p className="text-xs sm:text-sm font-bold">{stem.name}</p>
                          <p className={`text-[11px] ${mutedText}`}>{stem.channel}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleAtmosStemMute(stem.id)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition cursor-pointer ${
                            stem.muted
                              ? 'bg-rose-500/15 border-rose-500/40 text-rose-500'
                              : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                          }`}
                        >
                          {stem.muted ? 'MUTED' : `${stem.db.toFixed(1)} dBFS`}
                        </button>
                      </div>

                      <div className="w-full h-2.5 rounded-full bg-slate-800/60 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-sky-400 to-pink-500 transition-all duration-300"
                          style={{ width: `${meterWidthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 4: PRODUCTION SHOT LIST, VFX ASSETS & DELIVERY LEDGER
           ================================================================== */}
        {activeTab === 'dailies' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                  Camera-to-Cloud Master Asset &amp; VFX Delivery Pipeline
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  Production Shot List &amp; Delivery Ledger
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative w-full sm:w-52">
                  <Search
                    className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
                  />
                  <input
                    type="text"
                    value={shotSearch}
                    onChange={(e) => setShotSearch(e.target.value)}
                    placeholder="Search scenes or VFX..."
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080A11] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <select
                  aria-label="Filter by Codec"
                  value={shotCodecFilter}
                  onChange={(e) => setShotCodecFilter(e.target.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer focus:outline-none ${
                    isDaylightUI
                      ? 'bg-slate-50 border-slate-300 text-slate-800'
                      : 'bg-[#080A11] border-slate-700 text-slate-200'
                  }`}
                >
                  <option>All Codecs</option>
                  <option>8K ProRes 4444 XQ</option>
                  <option>6K EXR Sequence</option>
                  <option>4K DNxHR HQX</option>
                </select>

                <button
                  type="button"
                  onClick={handleExportShotLogCsv}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                    isDaylightUI
                      ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                      : 'bg-[#080A11] border-slate-700 text-slate-100 hover:border-violet-400'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>Export Camera-to-Cloud Shot Log (.CSV)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStageBookingSubmitted(false);
                    setIsBookStageModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white shadow-md shadow-violet-500/20 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <span>Book LED Soundstage</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Final Graded', 'Neural Rendering', 'Review Ready'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setShotStatusFilter(st)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                    shotStatusFilter === st
                      ? 'bg-violet-600 border-violet-500 text-white font-bold'
                      : `${subPanelBg} hover:border-violet-400/50`
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Responsive Shot Delivery Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800/40">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={
                      isDaylightUI
                        ? 'bg-slate-100 text-slate-600 border-b border-slate-200'
                        : 'bg-[#080A11] text-slate-400 border-b border-slate-800'
                    }
                  >
                    <th className="py-2.5 px-3.5 font-semibold">Shot ID</th>
                    <th className="py-2.5 px-3.5 font-semibold">Scene &amp; Neural VFX Pipeline</th>
                    <th className="py-2.5 px-3.5 font-semibold hidden md:table-cell">Codec &amp; Frames</th>
                    <th className="py-2.5 px-3.5 font-semibold">Status</th>
                    <th className="py-2.5 px-3.5 font-semibold text-right">Delivery Master</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {filteredShots.map((row) => (
                    <tr
                      key={row.id}
                      className={isDaylightUI ? 'hover:bg-slate-50' : 'hover:bg-slate-800/30'}
                    >
                      <td className="py-3 px-3.5 font-mono text-[11px] text-violet-400 whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="py-3 px-3.5">
                        <p className="font-bold">{row.scene}</p>
                        <p className={`text-[11px] mt-0.5 ${mutedText}`}>{row.vfxAsset}</p>
                      </td>
                      <td className="py-3 px-3.5 font-mono text-sky-400 hidden md:table-cell whitespace-nowrap">
                        {row.codec} • {row.frames}
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${
                            row.status === 'Final Graded'
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                              : row.status === 'Neural Rendering'
                              ? 'bg-pink-500/15 border-pink-500/40 text-pink-500'
                              : 'bg-sky-500/15 border-sky-400/40 text-sky-400'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className={`py-3 px-3.5 text-right text-[11px] font-mono ${mutedText}`}>
                        {row.deliveryTarget}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          SLIDE-OVER SHOT METADATA & TIMECODE INSPECTOR DRAWER
         ==================================================================== */}
      {selectedTake && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end">
          <div
            className={`w-full max-w-md h-full border-l p-6 flex flex-col justify-between overflow-y-auto ${cardBg}`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-violet-400">
                    {selectedTake.id} • CAMERA-TO-CLOUD METADATA
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">{selectedTake.title}</h3>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>{selectedTake.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTakeId(null)}
                  aria-label="Close Shot Metadata Inspector"
                  className="w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[10px] font-bold uppercase ${mutedText}`}>
                    SMPTE Timecode
                  </span>
                  <p className="text-base font-bold font-mono text-sky-400 mt-1">
                    {selectedTake.timecode}
                  </p>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[10px] font-bold uppercase ${mutedText}`}>
                    Master Codec
                  </span>
                  <p className="text-xs font-bold font-mono text-emerald-500 mt-1.5">
                    {selectedTake.codec}
                  </p>
                </div>
              </div>

              <div className={`p-3.5 rounded-2xl border space-y-2 text-xs ${subPanelBg}`}>
                <div>
                  <span className={`text-[10px] font-bold uppercase block ${mutedText}`}>
                    Camera &amp; Anamorphic Optics
                  </span>
                  <span className="font-semibold">{selectedTake.cameraRig}</span>
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase block ${mutedText}`}>
                    LED Stage Environment &amp; Show LUT
                  </span>
                  <span className="font-semibold text-violet-400">
                    {currentLedWorld.name} • {selectedTake.lutApplied}
                  </span>
                </div>
              </div>
            </div>

            {/* Approve for Final Grade & Re-Render Neural Upscale Actions */}
            <div className="pt-4 border-t border-slate-800/40 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleApproveTake(selectedTake.id)}
                className="w-full py-3 rounded-2xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Approve for Final Grade</span>
              </button>

              <button
                type="button"
                onClick={() => handleReRenderTake(selectedTake.id)}
                className="w-full py-3 rounded-2xl text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Re-Render Neural Upscale</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SOUNDSTAGE OPERATIONS GUIDE MODAL ('? Guide')
         ==================================================================== */}
      {isGuideOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-xl rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsGuideOpen(false)}
              aria-label="Close Soundstage Guide"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-violet-400">
              LumiereStage OS • Virtual Production Manual
            </span>
            <h3 className="text-xl font-bold mt-1 mb-4">
              How to Direct Your AI Spatial Cinema &amp; LED Soundstage
            </h3>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-violet-400 mb-1">01. LED-Volume Stage</p>
                <p className={mutedText}>
                  Switch UE5.5 virtual worlds across the curved 270° Micro-LED wall, slide the
                  motorized camera dolly (`2m` to `14m`), swap anamorphic lenses (`24mm`–`85mm`), and
                  trigger live 8K neural renders into the Camera-to-Cloud dailies stream.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-emerald-500 mb-1">02. GPU Render ROI Sim</p>
                <p className={mutedText}>
                  Model shooting days, 4K–8K 120fps resolution tiers, H100 GPU cluster allocation,
                  and AI NeRF caching to compare traditional location shoots against LED-volume
                  production.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-pink-500 mb-1">
                  03. Color &amp; LUT Pipeline &amp; 04. Shot Dailies
                </p>
                <p className={mutedText}>
                  Apply 16-bit ACEScct film LUTs, sculpt RGB Lift/Gamma/Gain curves, monitor spatial
                  Dolby Atmos stems, and export your Camera-to-Cloud shot log to <code>.CSV</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          BOOK LED SOUNDSTAGE MODAL
         ==================================================================== */}
      {isBookStageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsBookStageModalOpen(false)}
              aria-label="Close Stage Booking Modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-violet-400">
              LumiereStage Virtual Production Booking
            </span>
            <h3 className="text-xl font-bold mt-1 mb-1">
              Reserve 270° Micro-LED Soundstage &amp; H100 Pod
            </h3>
            <p className={`text-xs mb-4 ${mutedText}`}>
              Modeled Savings: {formatCompactMillions(studioTelemetry.netLocationSavings)} •{' '}
              {gpuNodesAllocated}x H100 GPUs
            </p>

            {stageBookingSubmitted ? (
              <div className={`p-5 rounded-2xl border text-center ${subPanelBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base mb-1">
                  Soundstage Hold &amp; Unreal VAD Pre-Light Scheduled
                </h4>
                <p className={`text-xs leading-relaxed mb-4 ${mutedText}`}>
                  Our Virtual Art Department (VAD) producer has locked Stage 01 genlock and cloud
                  GPU cluster allocation for <strong>{stageBookingForm.studioName}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setIsBookStageModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-violet-600 text-white cursor-pointer"
                >
                  Return to Soundstage OS
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookStageSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Production Studio / Agency Name
                  </label>
                  <input
                    type="text"
                    required
                    value={stageBookingForm.studioName}
                    onChange={(e) =>
                      setStageBookingForm((f) => ({ ...f, studioName: e.target.value }))
                    }
                    placeholder="e.g. A24 / Horizon Pictures"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080A11] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Executive Producer / Line Producer Email
                  </label>
                  <input
                    type="email"
                    required
                    value={stageBookingForm.producerEmail}
                    onChange={(e) =>
                      setStageBookingForm((f) => ({ ...f, producerEmail: e.target.value }))
                    }
                    placeholder="lineproducer@horizonpictures.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080A11] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block font-semibold mb-1 ${mutedText}`}>
                      Stage &amp; Compute Package
                    </label>
                    <select
                      value={stageBookingForm.stagePackage}
                      onChange={(e) =>
                        setStageBookingForm((f) => ({ ...f, stagePackage: e.target.value }))
                      }
                      className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none ${
                        isDaylightUI
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-[#080A11] border-slate-700 text-slate-100'
                      }`}
                    >
                      <option>Stage 01 • 270° 8K Micro-LED + 64x H100 Pod</option>
                      <option>Stage 02 • 360° Full Dome + 128x H100 Cluster</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block font-semibold mb-1 ${mutedText}`}>
                      Target Shoot Window
                    </label>
                    <select
                      value={stageBookingForm.shootWindow}
                      onChange={(e) =>
                        setStageBookingForm((f) => ({ ...f, shootWindow: e.target.value }))
                      }
                      className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none ${
                        isDaylightUI
                          ? 'bg-slate-50 border-slate-300 text-slate-900'
                          : 'bg-[#080A11] border-slate-700 text-slate-100'
                      }`}
                    >
                      <option>Q1 2027 • 14 Shooting Days</option>
                      <option>Q2 2027 • 30 Shooting Days</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl font-bold text-xs sm:text-sm bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2 transition cursor-pointer mt-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Confirm LED Soundstage Reservation</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}