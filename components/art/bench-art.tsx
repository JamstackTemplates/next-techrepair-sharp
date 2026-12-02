// Bench artwork shared by every page: tools, copper traces, the fracture rule, the parts tray,
// the soldering station, the 404 phone, the swollen cell and the parts bag. Same drawing style as
// the exploded view: 1.25px ink hairlines, flat token fills, 45° copper traces, no business text.
import type { CSSProperties } from 'react';
import { asset } from '../../lib/paths';

const line = { stroke: 'var(--art-line)', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const };
const hair = { ...line, strokeWidth: .75 };

/** Six tools laid parallel on the mat, used as a full-width band between sections. */
export function ToolRoll({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 1200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    {/* pentalobe driver */}
    <g transform="translate(40 52) rotate(-4)">
      <rect x="0" y="0" width="128" height="30" rx="4" fill="var(--art-plastic)" {...line} />
      {[16, 30, 44, 58, 72, 86, 100].map(x => <path key={x} d={`M${x} 4 V26`} {...hair} />)}
      <rect x="128" y="5" width="18" height="20" fill="var(--art-steel)" {...line} />
      <path d="M146 13 H230 V17 H146 Z" fill="var(--art-steel)" {...line} />
      <path d="M230 12 L238 15 L230 18 Z" fill="var(--art-steel-dark)" {...hair} />
      <circle cx="-2" cy="15" r="5" fill="var(--art-copper)" {...hair} />
    </g>
    {/* tri-wing driver */}
    <g transform="translate(300 92) rotate(3)">
      <rect x="0" y="0" width="112" height="28" rx="4" fill="var(--art-board-hi)" {...line} />
      {[14, 28, 42, 56, 70, 84].map(x => <path key={x} d={`M${x} 4 V24`} {...hair} />)}
      <rect x="112" y="5" width="16" height="18" fill="var(--art-steel)" {...line} />
      <path d="M128 12 H206 V16 H128 Z" fill="var(--art-steel)" {...line} />
      <path d="M206 10 L214 14 L206 18 Z" fill="var(--art-steel-dark)" {...hair} />
    </g>
    {/* nylon spudger */}
    <g transform="translate(560 40) rotate(-2)">
      <path d="M0 12 L22 2 H190 L214 12 L190 22 H22 Z" fill="var(--art-chip)" {...line} />
      <path d="M40 12 H170" stroke="var(--art-chip-hi)" strokeWidth=".75" vectorEffect="non-scaling-stroke" />
    </g>
    {/* opening picks */}
    <g transform="translate(600 92)">
      {[0, 18, 36].map((r, i) => <path key={r} transform={`rotate(${r - 18} 20 20)`} d="M2 4 L40 4 Q42 20 22 38 Q2 22 2 4 Z" fill={['var(--art-copper)', 'var(--art-glass)', 'var(--art-plastic)'][i]} {...line} />)}
    </g>
    {/* suction cup */}
    <g transform="translate(860 75)">
      <circle cx="0" cy="0" r="40" fill="var(--art-steel-dark)" fillOpacity=".55" {...line} />
      <circle cx="0" cy="0" r="30" fill="none" {...hair} />
      <path d="M-14 -46 Q0 -70 14 -46" fill="none" stroke="var(--art-line)" strokeWidth="6" strokeLinecap="round" />
      <rect x="-6" y="-46" width="12" height="40" fill="var(--art-steel)" {...line} />
    </g>
    {/* angled tweezers */}
    <g transform="translate(950 58) rotate(6)">
      <path d="M0 12 L190 2 L196 4 L184 8 L16 16 Z" fill="var(--art-steel)" {...line} />
      <path d="M0 12 L190 26 L196 24 L184 20 L16 8 Z" fill="var(--art-steel)" {...line} />
      <rect x="-6" y="7" width="12" height="10" fill="var(--art-steel-dark)" {...hair} />
    </g>
    {/* loose screws */}
    {[[262, 40], [278, 46], [1170, 120], [520, 124]].map(([x, y], i) => <g key={i}>
      <circle cx={x} cy={y} r="4.5" fill="var(--art-steel)" {...hair} /><path d={`M${x - 2} ${y} H${x + 2} M${x} ${y - 2} V${y + 2}`} {...hair} />
    </g>)}
  </svg>;
}

/** Copper traces with 45° jogs and vias. A "current" dash runs along them once when revealed. */
export function TraceDivider({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const paths = [
    'M-10 14 H320 L346 40 H700 L720 20 H1060 L1086 46 H1210',
    'M-10 26 H300 L326 52 H520',
    'M640 8 H880 L904 32 H1210',
  ];
  return <svg className={className} viewBox="0 0 1200 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    {paths.map(d => <path key={d} className="trace-path" d={d} fill="none" stroke="var(--art-copper)" strokeWidth="2" vectorEffect="non-scaling-stroke" />)}
    {paths.map(d => <path key={`c${d}`} className="trace-current" d={d} fill="none" stroke="var(--art-sheen)" strokeWidth="3" vectorEffect="non-scaling-stroke" />)}
    {[[520, 52], [346, 40], [700, 40], [640, 8], [904, 32], [1086, 46]].map(([x, y]) => <g key={`${x}${y}`}>
      <circle cx={x} cy={y} r="5.5" fill="var(--art-copper)" /><circle cx={x} cy={y} r="2" fill="var(--bg)" />
    </g>)}
  </svg>;
}

/** A hairline rule that splinters into cracks at its right end. */
export function FractureRule({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 1200 48" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
    <g fill="none" stroke="var(--art-line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
      <path d="M0 24 H1010" />
      <path d="M1010 24 L1048 18 L1092 26 L1140 12 L1200 16" />
      <path d="M1048 18 L1060 2 M1048 18 L1076 40 L1120 44 M1092 26 L1110 44 M1092 26 L1124 6 L1170 0 M1140 12 L1186 34 L1200 30 M1010 24 L1030 38 L1052 46" />
      <path d="M1036 20 L1046 30 L1060 26 L1056 14 Z" strokeWidth=".75" />
    </g>
  </svg>;
}

/** Anti-static compartment tray from above, holding loose parts. Page head of Repairs. */
export function PartsTray({ className = '' }: { className?: string }) {
  const cells: [number, number][] = [[24, 24], [184, 24], [344, 24], [24, 184], [184, 184], [344, 184]];
  return <svg className={className} viewBox="0 0 520 360" role="img" aria-label="Parts tray holding screws, a ribbon cable, a battery cell, a camera module and a charging-port flex" focusable="false">
    <path d="M22 8 H514 V330 L498 346 H6 V24 Z" fill="var(--art-line)" opacity=".16" transform="translate(6 8)" />
    <path d="M22 4 H510 V326 L494 342 H6 V20 Z" fill="var(--art-tray)" {...line} />
    {cells.map(([x, y], i) => <path key={i} d={`M${x + 10} ${y} H${x + 152} V${y + 142} L${x + 142} ${y + 152} H${x} V${y + 10} Z`} fill="var(--art-mat)" {...line} />)}
    {/* screws */}
    {[[70, 70], [86, 82], [62, 96], [100, 64], [112, 100], [78, 118], [124, 80], [96, 128]].map(([x, y], i) => <g key={i}>
      <circle cx={x} cy={y} r="7" fill="var(--art-steel)" {...line} />
      <path d={`M${x - 3} ${y - 1} L${x} ${y - 4} L${x + 3} ${y - 1} L${x + 2} ${y + 3} L${x - 2} ${y + 3} Z`} fill="var(--art-line)" />
    </g>)}
    {/* ribbon cable */}
    <path d="M206 60 H268 Q296 60 296 88 V102 Q296 120 278 120 H230 Q210 120 210 140 V156" fill="none" stroke="var(--art-plastic)" strokeWidth="16" />
    <path d="M206 60 H268 Q296 60 296 88 V102 Q296 120 278 120 H230 Q210 120 210 140 V156" fill="none" stroke="var(--art-line)" strokeWidth=".75" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
    <rect x="196" y="48" width="22" height="24" fill="var(--art-chip)" {...line} />
    {/* battery cell */}
    <rect x="372" y="44" width="96" height="112" rx="4" fill="var(--art-cell)" {...line} />
    <rect x="404" y="34" width="34" height="12" fill="var(--art-plastic)" {...line} />
    <path d="M400 128 H414 M407 121 V135 M430 128 H444" stroke="var(--art-cell-mark)" strokeWidth="2" />
    {/* camera module */}
    <rect x="52" y="212" width="96" height="96" rx="14" fill="var(--art-chip)" {...line} />
    <circle cx="82" cy="242" r="16" fill="var(--art-panel)" stroke="var(--art-steel)" strokeWidth="2" />
    <circle cx="118" cy="278" r="16" fill="var(--art-panel)" stroke="var(--art-steel)" strokeWidth="2" />
    <circle cx="82" cy="242" r="6" fill="var(--art-glass)" opacity=".6" /><circle cx="118" cy="278" r="6" fill="var(--art-glass)" opacity=".6" />
    {/* charge-port flex */}
    <path d="M206 300 H322 V322 H206 Z" fill="var(--art-board)" {...line} />
    <path d="M230 300 V222 H290 V300" fill="none" stroke="var(--art-plastic)" strokeWidth="12" />
    <rect x="250" y="306" width="30" height="12" rx="4" fill="var(--art-steel)" {...line} />
    {/* spudger tips and picks */}
    <path d="M372 296 L460 220 L470 228 L384 304 Z" fill="var(--art-chip)" {...line} />
    <path d="M396 230 L428 226 Q430 246 412 258 Q394 244 396 230 Z" fill="var(--art-copper)" {...line} />
    {/* bin label */}
    <rect x="378" y="166" width="78" height="22" fill="var(--art-paper)" {...hair} />
    <text x="417" y="182" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="var(--art-line)">No. 07</text>
  </svg>;
}

const SOLDER_STATION_ALT =
  'A soldering station on an anti-static mat: a stereo microscope over a logic board held in a precision vise clamp, with a soldering iron resting in its coiled stand, angled tweezers and a magnetic screw tray';

/** Microscope arm, iron in its stand and a board in a clamp. Page head of How it works. */
export function SolderStation({ className = '' }: { className?: string }) {
  return <div className={`overflow-hidden border border-line/80 ${className}`}>
    <img
      src={asset('/solder-station-light.webp')}
      alt={SOLDER_STATION_ALT}
      width={1200}
      height={896}
      fetchPriority="high"
      decoding="async"
      className="theme-img-light h-auto w-full"
    />
    <img
      src={asset('/solder-station-dark.webp')}
      alt={SOLDER_STATION_ALT}
      width={1200}
      height={896}
      fetchPriority="high"
      decoding="async"
      className="theme-img-dark h-auto w-full"
    />
  </div>;
}

/** Phone face down with a fractured back and a loose display flex. 404 art. */
export function DroppedPhone({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 560 380" role="img" aria-label="A dropped phone lying face down, its back glass shattered and a display cable curling out of the seam" focusable="false">
    <g transform="matrix(0.78 0.3 -0.55 0.48 290 40)">
      <rect x="0" y="0" width="200" height="400" rx="26" fill="var(--art-line)" opacity=".1" transform="translate(18 26)" />
      <rect x="0" y="10" width="200" height="400" rx="26" fill="var(--art-side)" {...line} />
      <rect x="0" y="0" width="200" height="400" rx="26" fill="var(--art-steel-dark)" {...line} />
      <rect x="14" y="14" width="82" height="82" rx="18" fill="var(--art-chip)" {...line} />
      {[[36, 36], [74, 36], [36, 74]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="14" fill="var(--art-panel)" stroke="var(--art-steel)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}
      <g fill="none" stroke="var(--art-sheen)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".9">
        <path d="M120 250 L200 196 M120 250 L196 330 M120 250 L132 400 M120 250 L40 380 M120 250 L0 270 M120 250 L20 150 M120 250 L104 100 M120 250 L170 110" />
        <path d="M100 236 L122 226 L140 240 L138 262 L116 272 L98 258 Z" />
        <path d="M80 220 L118 200 L156 214 L168 252 L150 290 L106 298 L72 270 Z" />
        <path d="M54 206 L116 170 L180 196 L194 262 L170 322 L100 338 L42 296 Z" />
      </g>
      {/* the display flex curling out of the seam */}
      <path d="M200 300 C 250 300, 270 340, 240 360 C 214 378, 236 414, 280 404" fill="none" stroke="var(--art-plastic)" strokeWidth="14" />
      <rect x="270" y="392" width="30" height="22" fill="var(--art-chip)" {...line} />
    </g>
    {/* reconnect here: a dimension line leading nowhere */}
    <g fill="none" stroke="var(--art-copper)" strokeWidth="1.25" strokeDasharray="5 5">
      <path d="M268 300 L330 344 H470" />
    </g>
    <g stroke="var(--art-copper)" strokeWidth="1.5">
      <circle cx="482" cy="344" r="11" fill="none" />
      <path d="M475 337 L489 351 M489 337 L475 351" />
    </g>
  </svg>;
}

/** Cross-section of a swollen cell against its normal outline. */
export function SwollenCell({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 320 180" role="img" aria-label="Side view of a swollen battery cell bulging past its normal outline" focusable="false">
    <path d="M20 134 H300 V150 H20 Z" fill="var(--art-steel-dark)" {...line} />
    <path d="M40 108 C 60 40, 260 40, 280 108 V126 H40 Z" fill="var(--art-cell)" {...line} />
    <rect x="40" y="96" width="240" height="30" fill="none" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="5 4" />
    <g stroke="var(--amber)" strokeWidth="1.5" fill="none">
      <path d="M160 84 V44 M152 54 L160 44 L168 54" />
      <path d="M100 86 L84 58 M84 70 L84 58 L95 62" />
      <path d="M220 86 L236 58 M236 70 L236 58 L225 62" />
    </g>
    <path d="M100 20 H220 L232 36 H88 Z" fill="var(--art-panel)" opacity=".85" {...line} />
    <path d="M130 20 L150 36 M180 20 L168 36" fill="none" stroke="var(--art-sheen)" strokeWidth="1" />
  </svg>;
}

/** Anti-static parts bag silhouette that sits behind a block of text. */
export function PartsBag({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return <svg className={className} style={style} viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M8 8 H292 V392 H8 Z" fill="var(--art-steel)" fillOpacity=".16" {...line} />
    <path d="M8 34 H292 M8 42 H292" {...line} fill="none" />
    <path d="M8 8 H292 V24 H8 Z" fill="var(--art-steel)" fillOpacity=".35" />
  </svg>;
}

/** The ESD mark: a hand crossed out in a triangle. Generic, no text. */
export function EsdMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 40 36" aria-hidden="true" focusable="false">
    <path d="M20 3 L37 33 H3 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M14 27 V18 Q14 15 16 15 Q18 15 18 18 V14 Q18 12 20 12 Q22 12 22 14 V17 Q22 15 24 15 Q26 15 26 18 V25 Q26 28 23 28 H15" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 29 L30 12" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
}
