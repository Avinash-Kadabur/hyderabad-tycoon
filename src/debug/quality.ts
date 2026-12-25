// Which quality the game starts on. Pure, so it can be unit tested.

export type Quality = 'low' | 'high';

export interface QualityInput {
  /** The page's query string, for example "?quality=low". */
  search: string;
  /** navigator.deviceMemory in GB. Undefined where the browser doesn't report it (iPhones). */
  deviceMemory: number | undefined;
}

/** `?quality=low|high` wins; else phones reporting 2 GB or less start on Low; everything else starts on High. */
export function chooseQuality({ search, deviceMemory }: QualityInput): Quality {
  const asked = new URLSearchParams(search).get('quality');
  if (asked === 'low' || asked === 'high') return asked;
  if (deviceMemory !== undefined && deviceMemory <= 2) return 'low';
  return 'high';
}

/** The reported memory in GB, or undefined where the browser doesn't offer it. */
export function reportedDeviceMemory(): number | undefined {
  return (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
}

/** Reads the real browser values. */
export function currentQuality(): Quality {
  return chooseQuality({ search: window.location.search, deviceMemory: reportedDeviceMemory() });
}
