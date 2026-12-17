import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUpRight,
  BarChart2,
  Home,
  Landmark,
  MoreHorizontal,
  Settings,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import earthGlobeImg from '../../assets/earth-globe.png';

export function NetworkGlobeGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="240" height="240" fill="#05231C" />
      <rect x="16" y="16" width="208" height="208" stroke="#144D3E" strokeWidth="1" />
      <rect x="44" y="44" width="152" height="152" stroke="#00674F" strokeWidth="1.5" />
      <line x1="16" y1="120" x2="224" y2="120" stroke="#144D3E" strokeWidth="1" />
      <line x1="120" y1="16" x2="120" y2="224" stroke="#144D3E" strokeWidth="1" />
      <line x1="44" y1="44" x2="196" y2="196" stroke="#00674F" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="196" y1="44" x2="44" y2="196" stroke="#00674F" strokeOpacity="0.4" strokeWidth="1" />
      <rect x="92" y="92" width="56" height="56" fill="#00674F" />
      <rect x="106" y="106" width="28" height="28" fill="#19B77A" />
      <rect x="36" y="36" width="16" height="16" fill="#19B77A" />
      <rect x="188" y="36" width="16" height="16" fill="#B3DDD0" />
      <rect x="36" y="188" width="16" height="16" fill="#B3DDD0" />
      <rect x="188" y="188" width="16" height="16" fill="#00674F" />
    </svg>
  );
}

export function GatewayCardGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="200" fill="#09362B" />
      <rect x="1" y="1" width="318" height="198" stroke="#00674F" strokeWidth="1" />
      <rect x="24" y="24" width="36" height="26" fill="#19B77A" />
      <rect x="24" y="84" width="168" height="14" fill="#FFFFFF" fillOpacity="0.9" />
      <rect x="24" y="108" width="112" height="10" fill="#B3DDD0" fillOpacity="0.6" />
      <rect x="24" y="152" width="96" height="20" fill="#00674F" />
      <rect x="236" y="24" width="60" height="60" stroke="#B3DDD0" strokeWidth="1.5" />
      <rect x="248" y="36" width="16" height="16" fill="#FFFFFF" />
      <rect x="268" y="56" width="16" height="16" fill="#19B77A" />
      <rect x="216" y="152" width="80" height="20" stroke="#19B77A" strokeWidth="1" />
    </svg>
  );
}

export function GeometricQrGraphic({ size = 128 }: { size?: number }): JSX.Element {
  const cells = [
    [1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 0, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1],
    [0, 0, 0, 1, 1, 0, 0, 0, 0],
    [1, 0, 1, 1, 2, 1, 1, 0, 1],
    [0, 1, 0, 0, 1, 1, 0, 1, 0],
    [1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 0, 1, 1, 1, 0, 1],
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Geometric CREXENA checkout QR emblem"
    >
      <rect width="90" height="90" fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((val, c) =>
          val === 0 ? null : (
            <rect
              key={`${r}-${c}`}
              x={c * 10 + 1}
              y={r * 10 + 1}
              width="8"
              height="8"
              fill={val === 2 ? '#19B77A' : '#09362B'}
            />
          ),
        ),
      )}
    </svg>
  );
}

/**
 * Full-width stepped orthogonal running SVG circuit track spanning across the Hero section,
 * mirroring the reference's left-to-center-to-right animated flow line and central pulse node.
 */
export function HeroRunningCircuitSvg({ className = '' }: { className?: string }): JSX.Element {
  const mainTrack =
    'M 56 482 H 408 Q 420 482 420 470 V 322 Q 420 310 432 310 H 1006 Q 1018 310 1018 298 V 96 Q 1018 84 1030 84 H 1374';

  return (
    <svg
      viewBox="0 0 1440 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pn-circuit-beam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="78%" stopColor="#19B77A" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="pn-node-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="75%" stopColor="#19B77A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#19B77A" stopOpacity="0" />
        </radialGradient>
        <filter id="pn-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Crisp stepped circuit rail matching reference layout */}
      <path
        d={mainTrack}
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Running SVG primary energy pulse */}
      <path
        d={mainTrack}
        stroke="url(#pn-circuit-beam)"
        strokeWidth="2.5"
        strokeDasharray="140 520"
        strokeLinecap="round"
        className="animate-circuit-flow"
        vectorEffect="non-scaling-stroke"
        filter="url(#pn-soft-glow)"
      />

      {/* Running SVG secondary emerald highlight packet */}
      <path
        d={mainTrack}
        stroke="#19B77A"
        strokeWidth="2"
        strokeDasharray="52 608"
        strokeOpacity="0.85"
        strokeLinecap="round"
        className="animate-circuit-flow-fast"
        vectorEffect="non-scaling-stroke"
      />

      {/* Traveling orb along the exact circuit */}
      <circle r="4.5" fill="#19B77A" filter="url(#pn-soft-glow)">
        <animateMotion dur="5.5s" repeatCount="indefinite" path={mainTrack} />
      </circle>
      <circle r="3" fill="#FFFFFF">
        <animateMotion dur="5.5s" repeatCount="indefinite" path={mainTrack} />
      </circle>

      {/* Capsule terminal anchor bars: bottom-left below left box & top-right above right cards */}
      <rect x="56" y="478.5" width="124" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="56" y="478.5" width="42" height="7" rx="3.5" fill="#00674F" fillOpacity="0.85" />
      <rect x="1250" y="80.5" width="124" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="1332" y="80.5" width="42" height="7" rx="3.5" fill="#19B77A" />

      {/* Center glowing target node positioned over the centerpiece */}
      <g transform="translate(720, 310)">
        <circle r="36" fill="url(#pn-node-glow)" />
        <circle
          r="21"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          fill="none"
          className="animate-pulse-ring"
        />
        <circle
          r="16"
          fill="#FFFFFF"
          fillOpacity="0.22"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
        <circle r="5.5" fill="#FFFFFF" filter="url(#pn-soft-glow)" />
      </g>
    </svg>
  );
}

/**
 * Photorealistic 3D planet Earth globe asset (no wireframe or running SVG arcs).
 */
export function HeroGlobeGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <img
      src={earthGlobeImg}
      alt=""
      aria-hidden="true"
      className={`select-none rounded-full object-contain drop-shadow-[-10px_22px_28px_rgba(5,35,28,0.34)] ${className}`}
    />
  );
}

/**
 * Tall PAYNODE Sovereign Crypto Core centerpiece SVG rising behind/over the giant watermark,
 * fading cleanly at the base into the hero gradient with active running SVG telemetry rings.
 */
export function HeroCenterpieceGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 380 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pn-core-pillar" x1="190" y1="30" x2="190" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#008A6A" />
          <stop offset="45%" stopColor="#00674F" />
          <stop offset="78%" stopColor="#09362B" />
          <stop offset="100%" stopColor="#05231C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pn-facet-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B3DDD0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#00674F" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="pn-facet-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#09362B" />
          <stop offset="100%" stopColor="#041B15" />
        </linearGradient>
        <linearGradient id="pn-facet-emerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#19B77A" />
        </linearGradient>
        <radialGradient id="pn-core-aura" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#00674F" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#19B77A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#00674F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pn-bottom-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="66%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="96%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="pn-core-mask">
          <rect width="380" height="460" fill="url(#pn-bottom-fade)" />
        </mask>
      </defs>

      <g mask="url(#pn-core-mask)">
        {/* Ambient radial core glow */}
        <circle cx="190" cy="200" r="175" fill="url(#pn-core-aura)" />

        {/* Rotating SVG telemetry rings */}
        <circle
          cx="190"
          cy="196"
          r="152"
          stroke="#00674F"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="10 10"
          className="animate-orbit-slow"
        />
        <circle
          cx="190"
          cy="196"
          r="128"
          stroke="#19B77A"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="42 26 8 26"
          className="animate-orbit-reverse"
        />

        {/* Architectural lower monolith pedestal */}
        <polygon points="190,150 288,210 268,450 112,450 92,210" fill="url(#pn-core-pillar)" />
        <polygon points="190,150 288,210 268,450 190,450" fill="#05231C" fillOpacity="0.42" />

        {/* Vertical running SVG data conduits inside monolith */}
        <line
          x1="156"
          y1="230"
          x2="156"
          y2="430"
          stroke="#B3DDD0"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="18 24"
          className="animate-circuit-flow-fast"
        />
        <line
          x1="190"
          y1="210"
          x2="190"
          y2="440"
          stroke="#19B77A"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeDasharray="28 32"
          className="animate-circuit-flow"
        />
        <line
          x1="224"
          y1="230"
          x2="224"
          y2="430"
          stroke="#B3DDD0"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="18 24"
          className="animate-circuit-reverse"
        />

        {/* Upper Isometric Crystalline Shield / PAYNODE Crest */}
        {/* Outer shield silhouette */}
        <polygon
          points="190,34 294,94 294,218 190,282 86,218 86,94"
          fill="url(#pn-facet-dark)"
          stroke="#B3DDD0"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Left illuminated facet */}
        <polygon points="190,34 190,158 86,218 86,94" fill="#00674F" fillOpacity="0.92" />
        {/* Top crown highlight */}
        <polygon points="190,34 294,94 190,158 86,94" fill="url(#pn-facet-light)" fillOpacity="0.72" />
        {/* Right deep facet */}
        <polygon points="190,158 294,94 294,218 190,282" fill="#05231C" fillOpacity="0.9" />

        {/* Running SVG perimeter trace around the hexagonal shield */}
        <polygon
          points="190,34 294,94 294,218 190,282 86,218 86,94"
          stroke="#19B77A"
          strokeWidth="2.5"
          strokeDasharray="85 480"
          className="animate-circuit-flow-fast"
        />

        {/* Interlocking PAYNODE Dual-Block Emblem at center */}
        <g transform="translate(142, 108)">
          <rect x="0" y="0" width="96" height="96" fill="#05231C" stroke="#B3DDD0" strokeWidth="1.5" />
          <rect x="14" y="14" width="32" height="32" fill="#FFFFFF" />
          <rect x="50" y="50" width="32" height="32" fill="url(#pn-facet-emerald)" />
          {/* Connecting ledger diagonal */}
          <line x1="46" y1="46" x2="50" y2="50" stroke="#B3DDD0" strokeWidth="3" />
        </g>

        {/* Satellite floating diamond nodes */}
        <g className="animate-float-soft">
          <rect
            x="64"
            y="144"
            width="16"
            height="16"
            transform="rotate(45 72 152)"
            fill="#00674F"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <rect
            x="300"
            y="144"
            width="16"
            height="16"
            transform="rotate(45 308 152)"
            fill="#19B77A"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </g>

        {/* Vertex pins */}
        <circle cx="190" cy="34" r="4" fill="#FFFFFF" />
        <circle cx="294" cy="94" r="3.5" fill="#19B77A" />
        <circle cx="86" cy="94" r="3.5" fill="#B3DDD0" />
      </g>
    </svg>
  );
}

/**
 * 3-Layer Stacked Settlement Cards matching the reference's bottom-right card stack,
 * styled in PAYNODE's Navy, Surface, and Brand Blue palette with animated signal SVGs.
 */
export function HeroStackedCardsGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <div className={`relative mx-auto w-full max-w-[320px] pt-16 select-none ${className}`}>
      {/* Back Card (Deep Forest) */}
      <div className="absolute left-6 right-6 top-0 h-44 rounded-2xl border border-[#144D3E] bg-[#05231C] px-4 py-2.5 text-white shadow-md transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div className="h-3.5 w-6 rounded-sm border border-[#B3DDD0]/40 bg-[#09362B]" />
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest text-[#B3DDD0]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#19B77A]" />
            <span>CREXENA</span>
          </div>
        </div>
      </div>

      {/* Middle Card (Crisp Ice/Surface) */}
      <div className="absolute left-3 right-3 top-8 h-44 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-[var(--text-primary)] shadow-lg transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div className="h-3.5 w-6 rounded-sm border border-[#19B77A] bg-[#19B77A]/20" />
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest text-[var(--text-primary)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#19B77A]" />
            <span>CREXENA</span>
          </div>
        </div>
      </div>

      {/* Front Card (Primary Emerald Green with watermark & running signal SVG) */}
      <div className="relative overflow-hidden rounded-2xl border border-[#19B77A]/60 bg-gradient-to-br from-[#008C6C] via-[#00674F] to-[#043D2F] p-5 text-white shadow-[0_24px_48px_rgba(5,35,28,0.28)]">
        {/* Subtle holographic PAYNODE prism watermark on card right */}
        <svg
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-4 top-5 h-32 w-32 opacity-20"
          aria-hidden="true"
        >
          <polygon points="70,10 124,42 124,102 70,132 16,102 16,42" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="46" y="46" width="22" height="22" rx="4" fill="#FFFFFF" />
          <rect x="72" y="72" width="22" height="22" rx="4" fill="#19B77A" />
        </svg>

        {/* Top row: Brand mark */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#DDF5E9]">
            SETTLEMENT LEDGER
          </span>
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-white">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#19B77A]" />
            <span>CREXENA</span>
          </div>
        </div>

        {/* Chip + Animated Contactless / On-Chain Signal SVG */}
        <div className="relative z-10 mt-5 flex items-center gap-3">
          <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true">
            <rect x="0.5" y="0.5" width="33" height="25" rx="4" fill="#E3F3ED" fillOpacity="0.92" stroke="#B3DDD0" />
            <line x1="11" y1="1" x2="11" y2="25" stroke="#09362B" strokeOpacity="0.35" />
            <line x1="23" y1="1" x2="23" y2="25" stroke="#09362B" strokeOpacity="0.35" />
            <line x1="1" y1="13" x2="33" y2="13" stroke="#09362B" strokeOpacity="0.35" />
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 16.5C8.2 14.3 8.2 9.7 6 7.5"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <path
              d="M10.5 19C14 15.2 14 8.8 10.5 5"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="12 12"
              className="animate-circuit-flow-fast"
            />
            <path
              d="M15 21.5C19.8 16.4 19.8 7.6 15 2.5"
              stroke="#19B77A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="16 16"
              className="animate-circuit-flow"
            />
          </svg>
        </div>

        {/* Ledger / Invoice Number */}
        <div className="relative z-10 mt-5 font-mono text-sm font-bold tracking-[0.18em] text-white sm:text-base">
          5467 3867 0099 3441
        </div>

        {/* Card Footer */}
        <div className="relative z-10 mt-4 flex items-end justify-between text-[10px]">
          <div>
            <div className="text-[8px] uppercase tracking-wider text-white/65">MERCHANT RAIL</div>
            <div className="mt-0.5 font-bold uppercase tracking-wider">MULTI-CHAIN CORE</div>
          </div>
          <div className="text-center">
            <div className="text-[8px] uppercase tracking-wider text-white/65">FEE</div>
            <div className="mt-0.5 font-bold text-[#DDF5E9]">0.50%</div>
          </div>
          <div className="text-right text-sm font-extrabold italic tracking-wider text-white">
            API v1
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Seamless sculpted SVG cutout rising from Section 2 surface up into the continuous Hero gradient,
 * creating rounded outer shoulders and angled diagonal slopes around the center trapezoid notch.
 */
export function Section2SculptedNotchSvg({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 1440 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 0 230 V 34 Q 0 0 34 0 H 394 Q 430 0 450 38 L 534 198 Q 544 214 564 214 H 876 Q 896 214 906 198 L 990 38 Q 1010 0 1046 0 H 1406 Q 1440 0 1440 34 V 230 Z"
        fill="var(--bg-surface)"
      />
    </svg>
  );
}

/**
 * Sculpted top cap for the "Grow Beyond Borders" Deep Navy anchor card:
 * rounded outer shoulders framing a smooth circular U-shaped recess for the floating globe.
 */
export function GrowBeyondCapSvg({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 1280 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 0 225 V 32 Q 0 0 32 0 H 370 Q 400 0 414 28 C 452 126 532 200 640 200 C 748 200 828 126 866 28 Q 880 0 910 0 H 1248 Q 1280 0 1280 32 V 225 Z"
        fill="var(--bg-navy-card)"
      />
    </svg>
  );
}

/**
 * Second-section right showcase: smooth rounded-chamfer Brand Blue SVG backdrop with an animated
 * PAYNODE settlement terminal SVG and three floating rounded status cards with halo checkmarks.
 */
export function GatewayGlobalPayoutGraphic({ className = '' }: { className?: string }): JSX.Element {
  return (
    <div className={`relative mx-auto w-full max-w-[560px] py-6 sm:px-6 ${className}`}>
      {/* Smooth Rounded-Chamfer Brand Blue Backdrop SVG */}
      <div className="relative mx-auto w-full max-w-[400px]">
        <svg
          viewBox="0 0 400 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full drop-shadow-[0_24px_48px_rgba(0,103,79,0.26)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pn-s2-backdrop" x1="0" y1="0" x2="400" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#009371" />
              <stop offset="52%" stopColor="#00674F" />
              <stop offset="100%" stopColor="#043A2C" />
            </linearGradient>
            <linearGradient id="pn-s2-screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#05231C" />
              <stop offset="100%" stopColor="#09362B" />
            </linearGradient>
          </defs>

          {/* Rounded-chamfer hexagonal backdrop frame */}
          <path
            d="M 28 0 H 316 Q 336 0 350 14 L 386 50 Q 400 64 400 84 V 312 Q 400 340 372 340 H 84 Q 64 340 50 326 L 14 290 Q 0 276 0 256 V 28 Q 0 0 28 0 Z"
            fill="url(#pn-s2-backdrop)"
          />

          {/* Subtle grid lines inside backdrop */}
          <line x1="20" y1="95" x2="380" y2="95" stroke="#FFFFFF" strokeOpacity="0.1" />
          <line x1="20" y1="185" x2="380" y2="185" stroke="#FFFFFF" strokeOpacity="0.1" />
          <line x1="115" y1="10" x2="115" y2="330" stroke="#FFFFFF" strokeOpacity="0.1" />
          <line x1="285" y1="10" x2="285" y2="330" stroke="#FFFFFF" strokeOpacity="0.1" />

          {/* Running SVG telemetry routes connecting cards to console */}
          <path
            d="M 30 96 H 124 Q 134 96 134 106 V 130 Q 134 140 144 140 H 265"
            stroke="#B3DDD0"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M 30 96 H 124 Q 134 96 134 106 V 130 Q 134 140 144 140 H 265"
            stroke="#19B77A"
            strokeWidth="2.2"
            strokeDasharray="38 180"
            strokeLinecap="round"
            className="animate-circuit-flow-fast"
          />
          <path
            d="M 372 172 H 282 Q 272 172 272 182 V 206 Q 272 216 262 216 H 112"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M 372 172 H 282 Q 272 172 272 182 V 206 Q 272 216 262 216 H 112"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeDasharray="44 190"
            strokeLinecap="round"
            className="animate-circuit-reverse"
          />

          {/* Central Stylized Checkout / Treasury Terminal Laptop Illustration */}
          <g transform="translate(80, 84)">
            {/* Console Screen */}
            <rect
              x="16"
              y="0"
              width="208"
              height="148"
              rx="10"
              fill="url(#pn-s2-screen)"
              stroke="#B3DDD0"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {/* Top window bar */}
            <path d="M 16 10 Q 16 0 26 0 H 214 Q 224 0 224 10 V 22 H 16 Z" fill="#03140F" />
            <circle cx="30" cy="11" r="3" fill="#00674F" />
            <circle cx="40" cy="11" r="3" fill="#19B77A" />
            <rect x="150" y="7" width="60" height="8" rx="4" fill="#09362B" />

            {/* Live Payout / Invoice Ledger Rows inside Screen */}
            <rect x="30" y="34" width="84" height="10" rx="3" fill="#B3DDD0" fillOpacity="0.85" />
            <rect x="172" y="34" width="38" height="10" rx="5" fill="#19B77A" />

            <rect x="30" y="54" width="180" height="32" rx="6" fill="#0C372C" stroke="#144D3E" />
            <rect x="40" y="64" width="66" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.82" />
            <rect x="40" y="74" width="44" height="4" rx="2" fill="#B3DDD0" fillOpacity="0.55" />
            <rect x="158" y="64" width="42" height="12" rx="6" fill="#19B77A" fillOpacity="0.25" stroke="#19B77A" />

            {/* Animated Settlement Progress Bar */}
            <rect x="30" y="96" width="180" height="6" rx="3" fill="#03140F" />
            <line
              x1="33"
              y1="99"
              x2="207"
              y2="99"
              stroke="#19B77A"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="70 120"
              className="animate-circuit-flow-fast"
            />

            {/* Mini multi-chain blocks */}
            <rect x="30" y="112" width="54" height="22" rx="5" fill="#09362B" stroke="#00674F" />
            <rect x="93" y="112" width="54" height="22" rx="5" fill="#09362B" stroke="#19B77A" />
            <rect x="156" y="112" width="54" height="22" rx="5" fill="#00674F" />

            {/* Laptop / Terminal Base */}
            <path d="M 2 149 H 238 L 226 165 Q 222 169 216 169 H 24 Q 18 169 14 165 Z" fill="#E3F3ED" />
            <rect x="94" y="153" width="52" height="4" rx="2" fill="#09362B" fillOpacity="0.3" />
          </g>
        </svg>
      </div>

      {/* Floating Card 1: Top-Left Brand Motto Card */}
      <div className="animate-float-soft absolute left-0 top-10 z-20 flex items-center gap-3 rounded-2xl border border-[var(--border-color)]/70 bg-[var(--bg-surface)] px-4 py-3 shadow-[0_18px_40px_rgba(5,35,28,0.12)] sm:left-2 sm:top-12">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00674F]">
          <svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="9" height="9" rx="2" fill="#FFFFFF" />
            <rect x="15" y="15" width="9" height="9" rx="2" fill="#19B77A" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="text-xs font-extrabold tracking-[0.14em] text-[var(--text-primary)]">
            CREXENA
          </div>
          <div className="mt-0.5 text-[10px] font-medium text-[var(--text-muted)]">
            Settle Less Risk, Pay Smarter
          </div>
        </div>
      </div>

      {/* Floating Card 2: Bottom-Left Amount Paid Card + Circular Halo Checkmark Badge */}
      <div className="absolute bottom-8 left-2 z-20 rounded-2xl border border-[var(--border-color)]/70 bg-[var(--bg-surface)] px-4 py-3 shadow-[0_18px_40px_rgba(5,35,28,0.12)] sm:bottom-10 sm:left-8">
        <div className="flex items-center gap-3 pr-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--brand-text)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="6" width="18" height="12" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-xs font-extrabold text-[var(--text-primary)]">1,560 USDT</div>
            <div className="mt-0.5 text-[10px] font-semibold text-[#19B77A]">Settled</div>
          </div>
        </div>
        {/* Overlapping Circular Checkmark Badge with translucent outer ring */}
        <span className="absolute -bottom-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--bg-surface)] bg-[#00674F] text-white shadow-md ring-4 ring-[#00674F]/20">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      </div>

      {/* Floating Card 3: Middle-Right Payment Invoice Confirmed Card + Circular Halo Checkmark Badge */}
      <div className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-2xl border border-[var(--border-color)]/70 bg-[var(--bg-surface)] px-4 py-3 shadow-[0_18px_40px_rgba(5,35,28,0.12)] sm:right-0">
        <div className="flex items-center gap-3 pl-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--brand-text)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
              PAYMENT
              <br />
              INVOICE
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-[#19B77A]">Confirmed</div>
          </div>
        </div>
        {/* Overlapping Circular Checkmark Badge with translucent outer ring */}
        <span className="absolute -bottom-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--bg-surface)] bg-[#19B77A] text-white shadow-md ring-4 ring-[#19B77A]/20">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/**
 * Section 6 "USER FRIENDLY MOBILE CONSOLE" 3-screen mobile showcase matching the reference layout
 * in PAYNODE's navy/blue/emerald palette across light and dark modes.
 */
export function MobileAppShowcaseScreens(): JSX.Element {
  return (
    <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8">
      {/* Screen 1 (Left): Brand Splash & Sovereign Core Screen */}
      <div className="relative flex min-h-[580px] lg:min-h-[620px] flex-col items-center justify-between overflow-hidden rounded-[30px] border border-white/60 bg-[linear-gradient(180deg,#E5F5EF_0%,#FFFFFF_55%,#C2E6DA_100%)] px-6 py-12 shadow-[0_24px_56px_rgba(5,35,28,0.12)] dark:border-[var(--border-color)] dark:bg-[linear-gradient(180deg,#06231B_0%,#082A21_55%,#05231C_100%)]">
        {/* Giant background watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center text-[66px] font-extrabold uppercase leading-none tracking-wider text-white/80 dark:text-white/[0.06]"
        >
          CREXENA
        </div>

        {/* Centerpiece Sovereign Core */}
        <div className="relative -my-6 flex flex-1 items-center justify-center">
          <HeroCenterpieceGraphic className="h-auto w-60" />
        </div>

        {/* Bottom brand lockup + running SVG loading arc */}
        <div className="relative z-10 flex flex-col items-center gap-3.5">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="6" fill="#00674F" />
              <rect x="6" y="6" width="8" height="8" rx="1.5" fill="#FFFFFF" />
              <rect x="14" y="14" width="8" height="8" rx="1.5" fill="#19B77A" />
            </svg>
            <span className="text-sm font-extrabold tracking-[0.16em] text-[var(--text-primary)]">
              CREXENA
            </span>
          </div>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="animate-orbit-slow"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" stroke="#00674F" strokeOpacity="0.18" strokeWidth="2.5" />
            <path
              d="M 12 3 A 9 9 0 1 1 3.8 15.8"
              stroke="#00674F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Screen 2 (Center): Live Balance, Actions & Dark Forest Transactions Sheet */}
      <div className="relative flex min-h-[580px] lg:min-h-[620px] flex-col justify-between overflow-hidden rounded-[30px] border border-white/70 bg-[var(--bg-surface)] shadow-[0_24px_56px_rgba(5,35,28,0.16)] dark:border-[var(--border-color)]">
        {/* Top bar */}
        <div className="px-5 pt-6">
          <div className="flex items-center justify-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="6" fill="#00674F" />
              <rect x="6" y="6" width="8" height="8" rx="1.5" fill="#FFFFFF" />
              <rect x="14" y="14" width="8" height="8" rx="1.5" fill="#19B77A" />
            </svg>
            <span className="text-[11px] font-extrabold tracking-[0.14em] text-[var(--text-primary)]">
              CREXENA
            </span>
          </div>

          {/* Merchant Identity Row */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00674F] to-[#19B77A] text-[10px] font-extrabold text-white">
                PN
              </span>
              <div className="leading-tight">
                <div className="text-[11px] font-bold text-[var(--text-primary)]">
                  Merchant Sandbox
                </div>
                <div className="text-[9px] font-medium text-[var(--text-muted)]">#PN-60DFG</div>
              </div>
            </div>
            <MoreHorizontal className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
        </div>

        {/* Multi-Asset Balance Carousel */}
        <div className="relative mt-4 flex items-stretch justify-center gap-2.5 px-2">
          {/* Left Peeking Card */}
          <div className="w-10 shrink-0 rounded-r-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2 text-right opacity-75">
            <div className="text-[8px] font-bold text-[var(--text-muted)]">BTC</div>
            <div className="mt-2 text-[11px] font-extrabold text-[var(--text-primary)]">0.42</div>
          </div>

          {/* Main Active Balance Card */}
          <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#008C6C] via-[#00674F] to-[#044132] px-4 pb-8 pt-4 text-white shadow-lg">
            <div className="flex items-center justify-between text-[10px] text-white/85">
              <span>USDT Balance</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                TRC20
              </span>
            </div>
            <div className="mt-2.5 text-center text-[22px] font-extrabold tracking-tight">
              $ 32,000.86
            </div>
          </div>

          {/* Right Peeking Card */}
          <div className="w-10 shrink-0 rounded-l-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2 opacity-75">
            <div className="text-[8px] font-bold text-[var(--text-muted)]">ETH</div>
            <div className="mt-2 text-[11px] font-extrabold text-[var(--text-primary)]">4.18</div>
          </div>
        </div>

        {/* Overlapping 4 Quick Action Buttons */}
        <div className="relative z-10 -mt-4 flex items-center justify-center gap-2 px-4">
          <span className="inline-flex h-8 items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 text-[10px] font-bold text-[var(--text-primary)] shadow-md">
            Add +
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md">
            <Landmark className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Dark Forest Bottom Ledger Sheet + Bottom Tab Bar */}
        <div className="mt-4 flex flex-1 flex-col justify-between rounded-t-[26px] bg-[#05231C] pt-6 text-white">
          <div className="px-5">
            <div className="text-xs font-bold text-white/90">Latest Transactions</div>
            <div className="mt-4 divide-y divide-white/10 text-[10.5px]">
              <div className="flex items-center justify-between py-3.5">
                <div>
                  <div className="font-semibold text-white">Payout To TREASURY_WL_01</div>
                  <div className="mt-0.5 text-[9.5px] text-[#19B77A]">Completed</div>
                </div>
                <div className="font-bold text-white/90">-670 USDT</div>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <div>
                  <div className="font-semibold text-white">Invoice · INV-2026-0412</div>
                  <div className="mt-0.5 text-[9.5px] text-[#19B77A]">Completed</div>
                </div>
                <div className="font-bold text-[#19B77A]">+1,000 USDT</div>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <div>
                  <div className="font-semibold text-white">Payout To TREASURY_WL_02</div>
                  <div className="mt-0.5 text-[9.5px] text-[#19B77A]">Completed</div>
                </div>
                <div className="font-bold text-white/90">-800 USDT</div>
              </div>
            </div>
          </div>

          {/* Bottom Tab Navigation */}
          <div className="relative mt-2 flex items-center justify-around rounded-t-2xl bg-[var(--bg-surface)] px-3 py-2.5 text-[8px] font-semibold text-[var(--text-muted)]">
            <div className="flex flex-col items-center gap-0.5">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>Activity</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <BarChart2 className="h-3.5 w-3.5" />
              <span>Overview</span>
            </div>
            <div className="-mt-6 flex h-11 w-11 items-center justify-center rounded-full border-4 border-[var(--bg-surface)] bg-[#00674F] text-white shadow-lg">
              <Home className="h-4 w-4" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <Wallet className="h-3.5 w-3.5" />
              <span>Wallets</span>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <Settings className="h-3.5 w-3.5" />
              <span>Settings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Screen 3 (Right): Tilted PAYNODE Card Visual + POS/Sandbox CTA */}
      <div className="relative flex min-h-[580px] lg:min-h-[620px] flex-col justify-between overflow-hidden rounded-[30px] border border-white/70 bg-[var(--bg-surface)] p-7 shadow-[0_24px_56px_rgba(5,35,28,0.14)] dark:border-[var(--border-color)]">
        {/* Stylized Tilted PAYNODE Card + Sculpted Metallic Backdrop */}
        <div className="relative -mx-7 -mt-7 flex h-[360px] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#EFF8F4_0%,var(--bg-surface)_100%)] dark:bg-[linear-gradient(180deg,#093429_0%,var(--bg-surface)_100%)]">
          {/* Soft radial glow */}
          <div className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#00674F]/15 blur-2xl" />

          {/* Tilted Emerald CREXENA Card */}
          <div className="relative -ml-6 w-[262px] -rotate-[16deg] overflow-hidden rounded-2xl border border-[#19B77A]/70 bg-gradient-to-br from-[#008C6C] via-[#00674F] to-[#043D2F] p-5 text-white shadow-[0_24px_48px_rgba(5,35,28,0.3)]">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-bold uppercase tracking-widest text-[#DDF5E9]">
                INSTANT POS
              </span>
              <div className="flex items-center gap-1 text-[10px] font-extrabold tracking-widest">
                <span className="inline-block h-2 w-2 rounded-full bg-[#19B77A]" />
                <span>CREXENA</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <svg width="26" height="20" viewBox="0 0 34 26" fill="none" aria-hidden="true">
                <rect x="0.5" y="0.5" width="33" height="25" rx="4" fill="#E3F3ED" fillOpacity="0.92" />
                <line x1="11" y1="1" x2="11" y2="25" stroke="#09362B" strokeOpacity="0.35" />
                <line x1="23" y1="1" x2="23" y2="25" stroke="#09362B" strokeOpacity="0.35" />
              </svg>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M8 17C10.5 14 10.5 10 8 7"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M13 20C17 15.5 17 8.5 13 4"
                  stroke="#19B77A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="14 14"
                  className="animate-circuit-flow-fast"
                />
              </svg>
            </div>

            <div className="mt-4 font-mono text-xs font-bold tracking-[0.16em]">
              5467 3867 0099 3441
            </div>

            <div className="mt-3 flex items-end justify-between text-[9px]">
              <div>
                <div className="text-[7px] text-white/65">RAIL</div>
                <div className="font-bold">MULTI-CHAIN</div>
              </div>
              <div className="text-xs font-extrabold italic">API v1</div>
            </div>
          </div>

          {/* Floating confirmation emerald badge overlapping lower right */}
          <div className="animate-float-soft absolute bottom-8 right-6 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--bg-surface)] bg-[#19B77A] text-white shadow-lg ring-4 ring-[#19B77A]/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        {/* Lower Editorial CTA Text */}
        <div className="pb-2 pt-6 text-left">
          <p className="text-[28px] font-medium leading-[1.2] tracking-tight text-[var(--text-primary)]">
            Launch your
            <br />
            free sandbox
            <br />
            <span className="font-bold">CREXENA</span>{' '}
            <Link
              to="/solutions/pos"
              className="font-bold text-[var(--brand-text)] underline decoration-2 underline-offset-4 hover:text-[#00523E] dark:hover:text-[#34D399]"
            >
              POS
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * High-density PAYNODE QR emblem with centered circular PAYNODE crest for the closing CTA card.
 */
export function PaynodeBrandedQrGraphic({ size = 148 }: { size?: number }): JSX.Element {
  // 17x17 deterministic QR-like matrix with 3 finder patterns + open center for emblem
  const rows = [
    '11111010110011111',
    '10001001011010001',
    '10101011001010101',
    '10001001100010001',
    '11111010111011111',
    '00000011001000000',
    '10110110001101101',
    '01101000000010010',
    '11001000000011011',
    '00110000000001100',
    '10101100000110101',
    '00000010110010010',
    '11111011001011011',
    '10001000110100101',
    '10101011010011010',
    '10001010011100101',
    '11111001100110111',
  ];

  return (
    <div
      className="relative inline-flex items-center justify-center rounded-2xl bg-white p-4 shadow-[0_14px_34px_rgba(5,35,28,0.12)]"
      style={{ width: size + 32, height: size + 32 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 170 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="CREXENA Merchant Console QR Emblem"
      >
        <rect width="170" height="170" fill="#FFFFFF" />
        {rows.map((row, r) =>
          row.split('').map((cell, c) =>
            cell === '1' ? (
              <rect
                key={`${r}-${c}`}
                x={c * 10 + 1}
                y={r * 10 + 1}
                width="8"
                height="8"
                rx="1.5"
                fill="#05231C"
              />
            ) : null,
          ),
        )}
      </svg>

      {/* Centered Circular PAYNODE Emblem Overlay */}
      <div className="absolute flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#008C6C] to-[#00674F] shadow-md">
        <svg width="20" height="20" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="9" height="9" rx="2" fill="#FFFFFF" />
          <rect x="15" y="15" width="9" height="9" rx="2" fill="#19B77A" />
        </svg>
      </div>
    </div>
  );
}
