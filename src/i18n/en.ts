/** The English string table. Every user-facing word goes here and is read with `t()`. */
export const en = {
  'tool.move': 'Move',
  'tool.look': 'Look',
  'tool.road': 'Road',
  'tool.homes': 'Homes',
  'tool.shops': 'Shops',
  'tool.offices': 'IT Offices',
  'tool.bulldoze': 'Bulldoze',
  'tool.tooltip': '{label} ({key})',
  'sound.on': 'Turn sound on',
  'sound.off': 'Turn sound off',

  // Step 2's engine (only with ?engine=2). Refusals use the same words as step 1.
  'toast.fixed': "That's part of the map, so it stays as it is. 🚧",
  'toast.cantBulldozeWater': "You can't bulldoze water! 🌊",
  'toast.water': "That's water! 🌊 Bridges come later.",
  'toast.rocks': 'Big Deccan rocks! 🪨 Bulldoze them first ({price}).',
  'toast.bulldozeZoneFirst': 'Bulldoze this zone first to lay a road.',
  'toast.zoneBesideRoad': "That's a road! Zone the land next to it.",
  'toast.outOfMoney': 'Out of rupees! 💸',

  'confirm.one': '1 tile · {price} · City budget',
  'confirm.many': '{count} tiles · {price} · City budget',
  'confirm.leftOut': '{count} left out',
  'confirm.short': 'City budget short by {price}',
  'confirm.yes': 'Build these',
  'confirm.no': 'Drop this plan',
  'confirm.removeLast': 'Remove last',
  'confirm.dropped': 'Plan dropped',
  'confirm.pulse': 'Build these first, or tap ✗.',

  'undo.button': 'Undo',
  'undo.tooltip': 'Undo ({key})',
  'undo.done': 'Undone: {count} tiles. {price} back to the city budget.',
  'undo.nothing': 'Nothing to undo yet.',

  'pill.budget': 'City budget',
  'pill.tijori': 'Your money',
  'pill.tijoriHint': 'Your own money, kept apart from the city budget',

  'date.waiting': 'Starts with your first home',
  'date.shown': 'Year {year} · {month} {day}',
  'speed.pause': 'Pause',
  'speed.set': 'Speed ×{n}',
  'month.1': 'Jan',
  'month.2': 'Feb',
  'month.3': 'Mar',
  'month.4': 'Apr',
  'month.5': 'May',
  'month.6': 'Jun',
  'month.7': 'Jul',
  'month.8': 'Aug',
  'month.9': 'Sep',
  'month.10': 'Oct',
  'month.11': 'Nov',
  'month.12': 'Dec',

  'save.loaded': 'Welcome back! Your city is here.',
  'save.tooNew': 'That save is from a newer game, so it was left alone and nothing will be saved.',
  'save.broken': "Saving isn't available here, so this city won't be kept.",

  'device.noWebglTitle': 'Oh no!',
  'device.noWebglText': "This browser can't run the game.",
  'device.noWebglHint': 'Try Chrome or Safari, and Hyderabad will be waiting for you!',
} as const;

export type TKey = keyof typeof en;

/** Looks up a string and fills `{name}` placeholders from `vars`. */
export function t(key: TKey, vars?: Record<string, string | number>): string {
  const text: string = en[key];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
}
