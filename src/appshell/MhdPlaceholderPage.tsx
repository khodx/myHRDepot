import { useLocation } from 'react-router-dom';

export function MhdPlaceholderPage({ name }: { name?: string }) {
  const { pathname } = useLocation();
  return (
    <main>
      <p>{name ?? 'Page'}</p>
      <p>{pathname}</p>
    </main>
  );
}
