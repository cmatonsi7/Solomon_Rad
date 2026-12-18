const modules = import.meta.glob('../assets/img/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export type ImgSize = 'sm' | 'md' | 'lg';
export const imageUrl = (id: string, size: ImgSize): string =>
  modules[`../assets/img/${id.slice(0, 8)}-${size}.webp`] ?? '';

/** Intrinsic dimensions (w, h of the source files) to prevent layout shift. Anything not listed is 1376x768. */
const dims: Record<string, [number, number]> = {
  '3e19e90a': [848, 1264], '4f12248e': [848, 1264], '49fc00ca': [1264, 848],
  'f65d1848': [1027, 1531], 'd4aba242': [1027, 1531], 'c4045ade': [2400, 1355],
  'a1f0c3d7': [1165, 1350], 'b7e2d915': [1254, 1254],
  // Stock photos (Pexels licence), large size exported at 2400px wide.
  'c7d2e541': [2352, 1760], 'e3b81f06': [2400, 1600], 'a9f4c270': [2400, 1602],
  'b5e07d3a': [2400, 1602], 'd81c6e2b': [2400, 1600], 'f2a6c901': [2400, 1600],
  'a4c3e8f7': [2048, 2048], 'c0f5d2a8': [2352, 1760], 'e7b2a5d4': [2352, 1760],
  // Final picks (docs/image-picks-final.md).
  '5b8e2c41': [2400, 1355], 'c93a6f12': [2400, 1597], '7d41e0b8': [2400, 1800],
  'e2f87a35': [2400, 1911], '48b1d9c6': [2400, 3000], 'a06c3e9f': [2400, 1602],
  'f5d2b710': [2400, 1602], '3c7f95ad': [2400, 1350], 'b9e41a07': [2400, 1339],
  '1fa8c6d2': [1760, 2352], 'd47b02e9': [2400, 673], '62c0f4b3': [2400, 1600],
  '9e35d81a': [2400, 1800],
  // Client-supplied photography (batch 2).
  '01d9d39a': [1760, 2352], 'b1d7c204': [1355, 764], 'e4a93f68': [1355, 764],
};
export const imageDims = (full: string): [number, number] => dims[full.slice(0, 8)] ?? [1376, 768];

export const IMG = {
  controlRoom: 'c93a6f12', // shot list row 3: fibre patch panel
  homeHero: '5b8e2c41', // row 1: operator facing a video wall
  wall: 'fbe125c3',
  consoles: 'b9e41a07', // row 22: silhouette at a city window
  plaza: '01d9d39a',
  airport: '091c32b7',
  dataHall: 'b430952e',
  perimeter: '7d41e0b8', // row 13: substation behind a security fence
  skyline: 'ea3200da',
  meeting: '49fc00ca',
  serverRoom: 'd4aba242',
  cabinet: '4f12248e',
  fieldTeam: 'f65d1848',
  racks: '4f9210de',
  camera: 'c4045ade',
  anpr: '6fb751f9',
  screening: 'd3df1f0b',
  turnstile: 'd7b70510',
  survey: '62c0f4b3', // row 25: engineer in a hard hat with a tablet
  lab: '3e19e90a',
  ops: '22d2e9eb',
  founderSolomon: 'a1f0c3d7',
  founderConal: 'b7e2d915',
  commandCentre: 'c7d2e541',
  domeCamera: 'e3b81f06',
  serverRacks: 'a9f4c270',
  speedGates: 'b5e07d3a',
  fenceCamera: 'd81c6e2b',
  vehicleBarriers: 'f2a6c901',
  xrayScreening: 'a4c3e8f7',
  terminal: 'c0f5d2a8',
  videoConference: 'e7b2a5d4',
  boardroom: '1fa8c6d2',
  serverTechs: 'd47b02e9', // careers mosaic: control room
  careersInstall: 'b1d7c204', // careers mosaic: install work
  careersReview: 'e4a93f68', // careers mosaic: project review
} as const;
