import type { MhdAuthRoleName } from '@/features/authentication/Types';
import { mhdVisibleNavGroups, type MhdNavItem } from './mhdNav';

export interface MhdAskMatch {
  reply: string;
  path: string | null;
}

function moduleKeywords(item: MhdNavItem): string[] {
  const label = item.label.toLowerCase();
  const key = item.key.toLowerCase();
  const plurals = [label, key].map((keyword) =>
    keyword.endsWith('y') ? `${keyword.slice(0, -1)}ies` : `${keyword}s`,
  );
  return Array.from(new Set([label, key, ...plurals]));
}

export function mhdMatchAsk(text: string, roles: MhdAuthRoleName[]): MhdAskMatch {
  const modules = mhdVisibleNavGroups(roles).flatMap((group) => group.items);
  const query = text.trim().toLowerCase();
  const matched = modules.find((item) =>
    moduleKeywords(item).some((keyword) => query.includes(keyword)),
  );

  if (matched) return { reply: `Opening ${matched.label}.`, path: matched.path };

  const visible = modules.map((item) => item.label).join(', ');
  return {
    reply: `I can open: ${visible}. Try asking for one of them.`,
    path: null,
  };
}
