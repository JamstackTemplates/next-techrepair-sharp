// Signature artwork: a phone drawn as separated layers along a dashed assembly axis.
// Each layer is drawn flat (200 × 400 units) and projected with one dimetric matrix, so every
// detail on it lies in the right plane. Colours come from the --art-* tokens, so dark mode re-tints
// the drawing instead of inverting it. No text other than generic trade marks appears here; the
// callouts that name repairs and prices are HTML laid over the drawing by its parent.
import type { ReactNode } from 'react';

const M = '0.9 0.38 -0.62 0.42';
const TX = 278;
/** Project a plane point to screen coordinates for the layer at vertical offset ty. */
export function project(x: number, y: number, ty: number): [number, number] {
  return [0.9 * x - 0.62 * y + TX, 0.38 * x + 0.42 * y + ty];
}

const line = { stroke: 'var(--art-line)', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const };
const hair = { ...line, strokeWidth: .75 };

function Slab({ ty, depth, className, children, side }: { ty: number; depth: number; className: string; children: ReactNode; side: ReactNode }) {
  return <g className={`xv-layer ${className}`}>
    <g transform={`translate(0 ${depth}) matrix(${M} ${TX} ${ty})`}>{side}</g>
    <g transform={`matrix(${M} ${TX} ${ty})`}>{children}</g>
  </g>;
}

const phoneRect = (fill: string, extra: object = {}) =>
  <rect x="0" y="0" width="200" height="400" rx="26" fill={fill} {...line} {...extra} />;

function CoverGlass({ ty }: { ty: number }) {
  return <Slab ty={ty} depth={6} className="xv-glass" side={phoneRect('var(--art-side)')}>
    <rect className="xv-outline" x="0" y="0" width="200" height="400" rx="26" fill="var(--art-glass)" fillOpacity=".9" {...line} />
    <polygon points="44,5 112,5 5,160 5,86" fill="var(--art-sheen)" opacity=".38" />
    <polygon points="128,5 146,5 5,212 5,186" fill="var(--art-sheen)" opacity=".22" />
    <circle cx="100" cy="22" r="5" fill="var(--art-panel)" />
    {/* spiderweb fracture */}
    <g {...hair} fill="none" opacity=".85">
      <path d="M150 92 L196 40 M150 92 L200 118 M150 92 L172 196 M150 92 L96 160 M150 92 L58 74 M150 92 L128 6 M150 92 L118 300 M150 92 L196 70" />
      <path d="M136 82 L148 74 L162 80 L166 96 L156 108 L140 104 Z" />
      <path d="M118 66 L146 54 L178 64 L186 100 L170 128 L134 126 L112 104 Z" />
      <path d="M100 160 L122 186 M172 196 L150 224 M58 74 L40 96" />
    </g>
  </Slab>;
}

function DisplayPanel({ ty }: { ty: number }) {
  return <Slab ty={ty} depth={5} className="xv-display" side={phoneRect('var(--art-side)')}>
    <path d="M78 396 V438 H96 V452 H122 V438 H122 V396 Z" fill="var(--art-plastic)" {...line} />
    {phoneRect('var(--art-panel)')}
    <rect x="9" y="9" width="182" height="382" rx="19" fill="none" stroke="var(--art-chip-hi)" strokeWidth=".75" opacity=".5" vectorEffect="non-scaling-stroke" />
    <g stroke="var(--art-chip-hi)" strokeWidth=".5" opacity=".18" vectorEffect="non-scaling-stroke">
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1="10" y1={30 + i * 34} x2="190" y2={30 + i * 34} />)}
    </g>
  </Slab>;
}

function MidFrame({ ty }: { ty: number }) {
  return <Slab ty={ty} depth={9} className="xv-frame" side={<path fillRule="evenodd" d="M26 0H174A26 26 0 0 1 200 26V374A26 26 0 0 1 174 400H26A26 26 0 0 1 0 374V26A26 26 0 0 1 26 0ZM28 12A16 16 0 0 0 12 28V372A16 16 0 0 0 28 388H172A16 16 0 0 0 188 372V28A16 16 0 0 0 172 12Z" fill="var(--art-side)" {...line} />}>
    <path fillRule="evenodd" d="M26 0H174A26 26 0 0 1 200 26V374A26 26 0 0 1 174 400H26A26 26 0 0 1 0 374V26A26 26 0 0 1 26 0ZM28 12A16 16 0 0 0 12 28V372A16 16 0 0 0 28 388H172A16 16 0 0 0 188 372V28A16 16 0 0 0 172 12Z" fill="var(--art-frame)" {...line} />
    <g fill="var(--art-frame)" {...hair}>
      <path d="M12 150 H188 V160 H12 Z" />
      <circle cx="24" cy="155" r="3.2" fill="var(--art-steel-dark)" />
      <circle cx="176" cy="155" r="3.2" fill="var(--art-steel-dark)" />
    </g>
    <rect x="200" y="90" width="5" height="34" fill="var(--art-steel)" {...hair} />
    <rect x="-5" y="80" width="5" height="22" fill="var(--art-steel)" {...hair} />
    <rect x="-5" y="110" width="5" height="22" fill="var(--art-steel)" {...hair} />
  </Slab>;
}

function BatteryCell({ ty }: { ty: number }) {
  return <Slab ty={ty} depth={11} className="xv-cell" side={<rect x="34" y="176" width="132" height="200" rx="6" fill="var(--art-side)" {...line} />}>
    <path d="M70 176 V150 H100 V138 H130 V150 V176" fill="var(--art-plastic)" {...line} />
    <rect className="xv-outline" x="34" y="176" width="132" height="200" rx="6" fill="var(--art-cell)" {...line} />
    <rect x="44" y="186" width="112" height="180" rx="3" fill="none" stroke="var(--art-cell-mark)" strokeWidth=".75" opacity=".55" vectorEffect="non-scaling-stroke" />
    <text x="100" y="270" textAnchor="middle" fill="var(--art-cell-mark)" fontFamily="IBM Plex Mono, monospace" fontSize="20" fontWeight="500">Li-ion</text>
    <g stroke="var(--art-cell-mark)" strokeWidth="2.5" opacity=".9">
      <path d="M62 330 H82 M72 320 V340" />
      <path d="M118 330 H138" />
    </g>
    <g fill="var(--art-cell-mark)" opacity=".45">
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={60 + i * 17} y="292" width="11" height="3" />)}
    </g>
  </Slab>;
}

function LogicBoard({ ty }: { ty: number }) {
  const caps: [number, number][] = [[24, 30], [32, 30], [24, 46], [24, 62], [40, 62], [160, 112], [168, 112], [160, 126], [168, 126], [104, 112], [112, 112], [120, 112], [62, 136], [70, 136]];
  return <Slab ty={ty} depth={7} className="xv-board" side={<path d="M14 14 H186 V196 H118 V154 H14 Z M38 344 H162 V392 H38 Z" fill="var(--art-side)" {...line} />}>
    <path d="M60 190 V346 H78 V190 Z" fill="var(--art-plastic)" {...line} />
    <path className="xv-outline" d="M14 14 H186 V196 H118 V154 H14 Z" fill="var(--art-board)" {...line} />
    <path className="xv-outline" d="M38 344 H162 V392 H38 Z" fill="var(--art-board)" {...line} />
    {/* traces */}
    <g fill="none" stroke="var(--art-copper)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" opacity=".95">
      <path d="M44 120 H70 L84 106 H92" /><path d="M44 128 H74 L88 114 H92" /><path d="M150 70 H166 L176 80 V140" />
      <path d="M120 100 V126 L132 138 H176" /><path d="M30 80 H48 L58 90 V118" /><path d="M52 360 H86 L96 370 H148" />
      <path d="M124 64 H136" />
    </g>
    {/* SoC under a shield, memory, power chip */}
    <rect x="88" y="36" width="64" height="64" fill="var(--art-chip)" {...line} />
    <rect x="98" y="46" width="44" height="44" fill="none" stroke="var(--art-chip-hi)" strokeWidth=".75" vectorEffect="non-scaling-stroke" />
    <rect x="36" y="88" width="40" height="28" fill="var(--art-chip)" {...line} />
    <rect x="132" y="146" width="30" height="30" fill="var(--art-chip)" {...line} />
    <rect x="22" y="22" width="50" height="16" fill="var(--art-steel)" {...hair} />
    {caps.map(([x, y], i) => <rect key={i} x={x} y={y} width="6" height="10" fill="var(--art-chip-hi)" />)}
    {[[30, 140], [170, 30], [176, 180], [100, 128], [48, 380]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill="var(--art-copper)" />)}
    {/* charge port */}
    <rect x="84" y="384" width="32" height="14" rx="5" fill="var(--art-steel)" {...line} />
    <rect x="44" y="352" width="22" height="12" fill="var(--art-chip)" />
  </Slab>;
}

function BackGlass({ ty }: { ty: number }) {
  return <Slab ty={ty} depth={6} className="xv-back" side={phoneRect('var(--art-side)')}>
    {phoneRect('var(--art-steel-dark)')}
    <g fill="none" stroke="var(--art-copper)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".8">
      <circle cx="100" cy="236" r="52" /><circle cx="100" cy="236" r="44" /><circle cx="100" cy="236" r="36" /><circle cx="100" cy="236" r="28" />
    </g>
    <rect x="14" y="14" width="82" height="82" rx="18" fill="var(--art-chip)" {...line} />
    {[[36, 36], [74, 36], [36, 74]].map(([x, y], i) => <g key={i}>
      <circle cx={x} cy={y} r="14" fill="var(--art-panel)" stroke="var(--art-steel)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <circle cx={x} cy={y} r="6" fill="var(--art-glass)" opacity=".5" />
    </g>)}
    <circle cx="74" cy="74" r="5" fill="var(--art-paper)" />
    {/* dimension line along the long edge */}
    <g {...hair} fill="none">
      <path d="M200 0 H232 M200 400 H232 M224 6 V394" />
      <path d="M220 16 L224 4 L228 16 M220 384 L224 396 L228 384" fill="var(--art-line)" />
    </g>
  </Slab>;
}

/** Pentalobe screw head seen at an angle. */
function Screw({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="3" rx="7" ry="3.4" fill="var(--art-steel-dark)" {...hair} />
    <ellipse cx="0" cy="0" rx="7" ry="3.4" fill="var(--art-steel)" {...hair} />
    <path d="M0 -2 L1.4 0 L0 2 L-1.4 0 Z" fill="var(--art-line)" />
  </g>;
}

export const LAYER_GAP = 88;
export const VIEW = { width: 720, height: 730 };
/** Leader-line end points (in viewBox units) where the HTML callouts attach. */
export const CALLOUT_POINTS = { glass: { x: 500, y: 96 }, cell: { x: 500, y: 370 }, board: { x: 500, y: 560 } } as const;

/**
 * The full exploded phone with leader lines. `compact` draws only the three callout layers,
 * closer together and without leaders, for 390px screens and the Repairs sidebar.
 */
export function ExplodedView({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  if (compact) {
    const gap = 72;
    return <svg className={className} viewBox="-6 -24 480 456" role="img" aria-label="Exploded drawing of a phone: cover glass, battery cell and logic board" focusable="false">
      <g stroke="var(--art-line)" strokeWidth=".75" strokeDasharray="3 5" opacity=".6">
        <path d={`M278 0 V${2 * gap + 10}`} /><path d={`M458 76 V${2 * gap + 86}`} /><path d={`M30 168 V${2 * gap + 178}`} />
      </g>
      <polygon points={`${project(0, 0, 2 * gap + 40).join(',')} ${project(200, 0, 2 * gap + 40).join(',')} ${project(200, 400, 2 * gap + 40).join(',')} ${project(0, 400, 2 * gap + 40).join(',')}`} fill="var(--art-line)" opacity=".08" />
      <LogicBoard ty={2 * gap} />
      <BatteryCell ty={gap} />
      <CoverGlass ty={0} />
    </svg>;
  }
  const ty = (i: number) => 20 + i * LAYER_GAP;
  const axes: [number, number, number][] = [[278, ty(0), ty(5)], [458, ty(0) + 76, ty(5) + 76], [30, ty(0) + 168, ty(5) + 168], [210, ty(0) + 244, ty(5) + 244]];
  const leader = (pts: [number, number][], cls: string) => <g className={`xv-leader ${cls}`} stroke="var(--art-line)" fill="none">
    <polyline points={pts.map(p => p.join(',')).join(' ')} strokeWidth="1.25" />
    <circle cx={pts[0][0]} cy={pts[0][1]} r="3.5" fill="var(--art-line)" stroke="none" />
    <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="4.5" fill="var(--bg)" strokeWidth="1.5" />
  </g>;
  return <svg className={className} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="img" aria-label="Exploded drawing of a phone, from cover glass and display down through the frame, battery cell and logic board to the back glass" focusable="false">
    <polygon points={`${project(0, 0, ty(5) + 34).join(',')} ${project(200, 0, ty(5) + 34).join(',')} ${project(200, 400, ty(5) + 34).join(',')} ${project(0, 400, ty(5) + 34).join(',')}`} fill="var(--art-line)" opacity=".07" />
    <g stroke="var(--art-line)" strokeWidth=".75" strokeDasharray="3 5" opacity=".55">
      {axes.map(([x, a, b]) => <path key={x} d={`M${x} ${a - 14} V${b + 12}`} />)}
    </g>
    <BackGlass ty={ty(5)} />
    <LogicBoard ty={ty(4)} />
    <BatteryCell ty={ty(3)} />
    <MidFrame ty={ty(2)} />
    <DisplayPanel ty={ty(1)} />
    <CoverGlass ty={ty(0)} />
    <Screw x={30} y={ty(2) + 168 - 44} />
    <Screw x={30} y={ty(4) + 168 - 40} />
    <Screw x={458} y={ty(3) + 76 - 40} />
    <Screw x={210} y={ty(5) + 244 - 42} />
    <Screw x={278} y={ty(1) - 30} />
    {leader([[357, 115], [376, CALLOUT_POINTS.glass.y], [CALLOUT_POINTS.glass.x, CALLOUT_POINTS.glass.y]], 'xv-leader-glass')}
    {leader([[236, 471], [337, CALLOUT_POINTS.cell.y], [CALLOUT_POINTS.cell.x, CALLOUT_POINTS.cell.y]], 'xv-leader-cell')}
    {leader([[351, 471], [440, CALLOUT_POINTS.board.y], [CALLOUT_POINTS.board.x, CALLOUT_POINTS.board.y]], 'xv-leader-board')}
  </svg>;
}
