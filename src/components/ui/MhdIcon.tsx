import type { ReactNode, SVGProps } from 'react';

export type MhdIconName =
  'apps' | 'company' | 'people' | 'activities' | 'tasks' | 'users' | 'sparkle';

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
    company: <path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6" />,
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.4 2.7-5.5 6-5.5s6 2.1 6 5.5" />
      </>
    ),
    activities: <path d="M12 3 4 6v6c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6l-8-3z" />,
    tasks: <path d="m4 7 2 2 4-4M4 16l2 2 4-4M14 7h7M14 16h7" />,
    users: <path d="M12 3 4 6v6c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6l-8-3z" />,
    sparkle: (
      <path
        d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm7 11l.9 2.6 2.6.9-2.6.9L19 20l-.9-2.6-2.6-.9 2.6-.9L19 13z"
        fill="currentColor"
        stroke="none"
      />
    ),
  };

  return (
    <svg {...svgProps} fill={name === 'sparkle' ? 'currentColor' : 'none'}>
      {icons[name]}
    </svg>
  );
}
