// Background decorations and section frames drawn from the repair bench: printed circuit traces,
// a screw-sorting mat, an oscilloscope trace, cutting-mat angle guides, a loupe, a microscope
// reticle and an engineering drawing frame. All are decorative (aria-hidden) and carry no
// business-specific text. Tiled patterns are CSS masks, so they take their colour from tokens.
import type { CSSProperties, ReactNode } from 'react';

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const PCB_TILE = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" fill="none" stroke="#000" stroke-width="2">
<path d="M0 30H60L80 50H150L170 30H240"/><path d="M0 40H56L76 60H120"/><path d="M200 0V20L220 40V120L200 140H160"/>
<path d="M30 240V190L50 170H110L130 150V100"/><path d="M0 130H40L60 150V170"/><path d="M240 200H190L170 220V240"/>
<path d="M120 60V80M150 50V96L170 116H240"/><path d="M90 240V214L104 200H150"/>
<circle cx="120" cy="84" r="5"/><circle cx="160" cy="140" r="5"/><circle cx="130" cy="96" r="5"/><circle cx="60" cy="174" r="5"/>
<circle cx="154" cy="200" r="5"/><circle cx="16" cy="200" r="3" fill="#000"/><circle cx="96" cy="120" r="3" fill="#000"/>
<rect x="196" y="160" width="26" height="14"/><rect x="62" y="92" width="14" height="26"/>
</svg>`);

const SCREW_TILE = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" fill="none" stroke="#000" stroke-width="1.5">
<circle cx="34" cy="38" r="6"/><path d="M31 38H37M34 35V41"/><circle cx="52" cy="30" r="6"/><path d="M49 30H55M52 27V33"/>
<circle cx="170" cy="70" r="7"/><path d="M167 67L173 73M173 67L167 73"/><circle cx="96" cy="160" r="5"/><path d="M94 160H98"/>
<circle cx="110" cy="172" r="5"/><path d="M108 172H112"/><circle cx="190" cy="196" r="6"/><path d="M187 196H193M190 193V199"/>
<path d="M150 150L176 156M30 190L44 206"/>
</svg>`);

/** Faint copper trace network printed across a bare-board band. */
export function PcbPrint({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pcb-print pointer-events-none absolute inset-0 ${className}`} style={{ '--pcb-tile': PCB_TILE } as CSSProperties} />;
}

/** Loose screws scattered over a project-mat grid. */
export function ScrewsPrint({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`screws-print pointer-events-none absolute inset-0 ${className}`} style={{ '--screw-tile': SCREW_TILE } as CSSProperties} />;
}

/** A glowing scope trace: a clean edge, ringing, then a settled line. */
export function Waveform({ className = '' }: { className?: string }) {
  const d = 'M0 120 H140 V60 H300 V120 H420 L432 40 L444 150 L456 70 L468 128 L480 98 L492 116 L504 104 L516 110 H640 V60 H780 V120 H900 L920 90 L940 120 H1200';
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 1200 180" preserveAspectRatio="none">
    <path d={d} fill="none" stroke="var(--phosphor)" strokeWidth="6" opacity=".12" vectorEffect="non-scaling-stroke" />
    <path d={d} fill="none" stroke="var(--phosphor)" strokeWidth="1.5" opacity=".55" vectorEffect="non-scaling-stroke" />
  </svg>;
}

/** Fiducial mark: the copper target pick-and-place machines align a board by. */
export function Fiducial({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="20" cy="20" r="7" fill="currentColor" />
    <path d="M20 0V9M20 31V40M0 20H9M31 20H40" stroke="currentColor" strokeWidth="1" />
  </svg>;
}

/** Cutting-mat angle guides fanning from one corner, with a protractor arc. */
export function AngleGuides({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 600 600" preserveAspectRatio="xMinYMax slice">
    <g fill="none" stroke="var(--copper)" strokeWidth="1" opacity=".45">
      <path d="M0 600 L600 0" /><path d="M0 600 L600 254" /><path d="M0 600 L346 0" />
      <path d="M0 360 A240 240 0 0 1 240 600" strokeDasharray="4 6" />
      <path d="M0 480 A120 120 0 0 1 120 600" />
    </g>
  </svg>;
}

/** A jeweller's loupe resting on the sheet, magnifying the grid beneath it. */
export function Loupe({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 260 260">
    <defs><clipPath id="loupe-lens"><circle cx="110" cy="110" r="78" /></clipPath></defs>
    <path d="M168 168 L246 246" stroke="var(--art-chip)" strokeWidth="22" strokeLinecap="square" />
    <path d="M168 168 L246 246" stroke="var(--art-steel-dark)" strokeWidth="1.5" strokeLinecap="square" opacity=".6" />
    <circle cx="110" cy="110" r="78" fill="var(--surface)" />
    <g clipPath="url(#loupe-lens)" stroke="var(--line)" strokeWidth="2">
      {Array.from({ length: 7 }, (_, i) => <path key={`v${i}`} d={`M${26 + i * 28} 0 V260`} />)}
      {Array.from({ length: 7 }, (_, i) => <path key={`h${i}`} d={`M0 ${26 + i * 28} H260`} />)}
      <path d="M40 176 L120 96 H200" stroke="var(--copper)" strokeWidth="6" fill="none" />
      <circle cx="120" cy="96" r="11" fill="var(--copper)" stroke="none" /><circle cx="120" cy="96" r="4" fill="var(--surface)" stroke="none" />
    </g>
    <circle cx="110" cy="110" r="78" fill="var(--art-sheen)" opacity=".14" />
    <path d="M62 70 A60 60 0 0 1 104 46" fill="none" stroke="var(--art-sheen)" strokeWidth="5" opacity=".5" />
    <circle cx="110" cy="110" r="84" fill="none" stroke="var(--art-chip)" strokeWidth="12" />
    <circle cx="110" cy="110" r="90" fill="none" stroke="var(--art-line)" strokeWidth="1.25" />
  </svg>;
}

/** Microscope eyepiece reticle: rings, a cross and a measuring scale. */
export function Reticle({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 400 400">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="200" cy="200" r="196" /><circle cx="200" cy="200" r="150" strokeDasharray="2 6" /><circle cx="200" cy="200" r="70" />
      <path d="M200 4V396M4 200H396" />
      {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${100 + i * 10} ${i % 5 ? 194 : 188} V${i % 5 ? 206 : 212}`} />)}
    </g>
  </svg>;
}

/** Hairline crack network spreading across a whole page background. */
export function CrackField({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="var(--line)" strokeWidth="1.25">
      <path d="M600 330 L1200 60 M600 330 L1200 420 M600 330 L980 800 M600 330 L420 800 M600 330 L0 640 M600 330 L0 210 M600 330 L360 0 M600 330 L840 0" />
      <path d="M560 300 L612 280 L660 312 L652 368 L596 384 L548 352 Z" />
      <path d="M500 250 L620 210 L740 280 L730 400 L600 450 L470 400 L450 310 Z" />
      <path d="M380 170 L630 100 L880 220 L900 470 L640 580 L360 520 L300 330 Z" strokeDasharray="1 0" opacity=".7" />
      <path d="M900 470 L1010 520 M300 330 L190 300 M880 220 L960 120 M360 520 L280 620" />
    </g>
  </svg>;
}

/**
 * An engineering drawing sheet: a double border with zone markers on two edges and a title block
 * in the bottom-right corner. Used around the inner pages' heads.
 */
export function DrawingSheet({ children, sheet, className = '' }: { children: ReactNode; sheet?: string; className?: string }) {
  const zones = ['A', 'B', 'C'];
  const cols = ['1', '2', '3', '4', '5', '6'];
  return <div className={`relative border-[1.5px] border-ink p-2 md:p-3.5 ${className}`}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-3.5 top-0 hidden h-3.5 items-center font-mono text-[.62rem] leading-none text-muted md:flex">
      {cols.map(c => <span key={c} className="flex h-full flex-1 items-center justify-center border-l border-ink first:border-l-0">{c}</span>)}
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-3.5 left-0 hidden w-3.5 flex-col font-mono text-[.62rem] leading-none text-muted md:flex">
      {zones.map(z => <span key={z} className="flex flex-1 items-center justify-center border-t border-ink first:border-t-0">{z}</span>)}
    </div>
    <div className="relative border border-ink/60">
      {children}
      <dl aria-hidden="true" className="absolute bottom-0 right-0 hidden grid-cols-[auto_auto] border-l border-t border-ink/60 bg-surface font-mono text-[.66rem] leading-tight md:grid">
        <div className="border-b border-r border-ink/30 px-2.5 py-1.5"><dt className="text-muted">Sheet</dt><dd>{sheet ?? '—'}</dd></div>
        <div className="border-b border-ink/30 px-2.5 py-1.5"><dt className="text-muted">Rev.</dt><dd>C</dd></div>
        <div className="border-r border-ink/30 px-2.5 py-1.5"><dt className="text-muted">Scale</dt><dd>1:1</dd></div>
        <div className="px-2.5 py-1.5"><dt className="text-muted">Units</dt><dd>mm</dd></div>
      </dl>
    </div>
  </div>;
}
