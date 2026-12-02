// 24px icons in the bench hairline style. Decorative unless a label is passed.
import type { ReactNode } from 'react';

export type IconName = 'screen' | 'battery' | 'board' | 'phone' | 'tablet' | 'laptop' | 'clock' | 'shield' | 'drop' | 'lock' | 'warning' | 'pin' | 'mail' | 'call';

const paths: Record<IconName, ReactNode> = {
  screen: <><rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M14 7 L11 11 L13.5 12.5 L10 17 M11 11 L8 10" /></>,
  battery: <><rect x="6" y="4" width="12" height="17" rx="1.5" /><path d="M10 2.5 H14 V4 M9 15 H11 M10 14 V16 M13 15 H15" /></>,
  board: <><path d="M4 4 H20 V20 H4 Z" /><rect x="9" y="9" width="6" height="6" /><path d="M9 11 H6 M9 13 H6 M15 11 H18 M15 13 H18 M11 9 V6 M13 9 V6 M11 15 V18 M13 15 V18" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5 H13" /></>,
  tablet: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M11 18 H13" /></>,
  laptop: <><path d="M5 5.5 H19 V15.5 H5 Z" /><path d="M2.5 18.5 H21.5 L20 16 H4 Z" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7 V12 L15.5 14" /></>,
  shield: <><path d="M12 2.5 L19.5 5 V11 C19.5 16 16 19.5 12 21.5 C8 19.5 4.5 16 4.5 11 V5 Z" /><path d="M8.5 12 L11 14.5 L15.5 9.5" /></>,
  drop: <><path d="M12 3 C12 3 6 10 6 14.5 A6 6 0 0 0 18 14.5 C18 10 12 3 12 3 Z" /><path d="M9 15 A3 3 0 0 0 12 18" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" /><path d="M8 10.5 V7.5 A4 4 0 0 1 16 7.5 V10.5 M12 14 V17" /></>,
  warning: <><path d="M12 3 L21.5 20 H2.5 Z" /><path d="M12 9 V14 M12 16.5 V17.5" /></>,
  pin: <><path d="M12 21 C12 21 5.5 14.5 5.5 9.5 A6.5 6.5 0 0 1 18.5 9.5 C18.5 14.5 12 21 12 21 Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  mail: <><path d="M3 5.5 H21 V18.5 H3 Z" /><path d="M3 6 L12 13 L21 6" /></>,
  call: <><path d="M5 3.5 H9 L10.5 8 L8 9.5 C9 12 12 15 14.5 16 L16 13.5 L20.5 15 V19 C20.5 20 19.5 20.5 18.5 20.5 C10 20 4 14 3.5 5.5 C3.5 4.5 4 3.5 5 3.5 Z" /></>,
};

export function Icon({ name, className = 'size-6', label }: { name: IconName; className?: string; label?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="square"
    {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} focusable="false">{paths[name]}</svg>;
}

export const familyIcon = { screen: 'screen', battery: 'battery', board: 'board' } as const;
