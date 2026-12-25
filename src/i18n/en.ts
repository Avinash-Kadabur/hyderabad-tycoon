/** The English string table. Every user-facing word goes here and is read with `t()`. */
export const en = {
  'tool.move': 'Move',
  'tool.road': 'Road',
  'tool.homes': 'Homes',
  'tool.shops': 'Shops',
  'tool.offices': 'IT Offices',
  'tool.bulldoze': 'Bulldoze',
  'tool.tooltip': '{label} ({key})',
  'sound.on': 'Turn sound on',
  'sound.off': 'Turn sound off',
} as const;

export type TKey = keyof typeof en;

/** Looks up a string and fills `{name}` placeholders from `vars`. */
export function t(key: TKey, vars?: Record<string, string | number>): string {
  const text: string = en[key];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
}
