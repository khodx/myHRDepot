import type { ReactNode, SVGProps } from 'react';

export type MhdIconName =
  | 'apps'
  | 'sparkle'
  | 'company'
  | 'people'
  | 'activities'
  | 'tasks'
  | 'calendar'
  | 'communications'
  | 'attendance'
  | 'corrective-action'
  | 'documents'
  | 'attachments'
  | 'e-signature'
  | 'audit'
  | 'compliance'
  | 'security';

const svgProps: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function MhdIcon({ name }: { name: MhdIconName }) {
  const icons: Record<MhdIconName, ReactNode> = {
    apps: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
    sparkle: (
      <path
        fill="currentColor"
        stroke="none"
        d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.9 2.6 2.6.9-2.6.9L19 20l-.9-2.6-2.6-.9 2.6-.9L19 13z"
      />
    ),
    company: <path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6" />,
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.4 2.7-5.5 6-5.5s6 2.1 6 5.5" />
      </>
    ),
    activities: <path d="M12 3 4 6v6c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6l-8-3z" />,
    tasks: <path d="m4 7 2 2 4-4M4 16l2 2 4-4M14 7h7M14 16h7" />,
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17" />
      </>
    ),
    communications: <path d="M3 5h18v12H8l-5 4V5z" />,
    attendance: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    'corrective-action': <path d="M12 3 2.5 20h19L12 3zM12 10v4" />,
    documents: <path d="M6 3h8l5 5v13H6V3zM14 3v5h5" />,
    attachments: <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4" />,
    'e-signature': <path d="M4 20h16M5 16c3-8 5-9 6-7s-2 6 0 6 3-4 5-4" />,
    audit: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4.5-4.5" />
      </>
    ),
    compliance: <path d="M5 3h14v18l-7-3-7 3V3z" />,
    security: <path d="M12 3 4 6v6c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6l-8-3z" />,
  };

  return <svg {...svgProps}>{icons[name]}</svg>;
}
