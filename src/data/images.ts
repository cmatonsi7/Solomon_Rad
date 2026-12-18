const modules = import.meta.glob('../assets/img/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export type ImgSize = 'sm' | 'md' | 'lg';
export const imageUrl = (id: string, size: ImgSize): string =>
  modules[`../assets/img/${id.slice(0, 8)}-${size}.webp`] ?? '';

/** Intrinsic dimensions (w, h of the source files) to prevent layout shift. Anything not listed is 1376x768. */
const dims: Record<string, [number, number]> = {
  '3e19e90a': [848, 1264], '4f12248e': [848, 1264], '49fc00ca': [1264, 848],
  'f65d1848': [1027, 1531], 'd4aba242': [1027, 1531], 'c4045ade': [1679, 937],
  'a1f0c3d7': [1165, 1350], 'b7e2d915': [1254, 1254],
  // Stock photos (Pexels licence), large size exported at 2400px wide.
  'c7d2e541': [2400, 1350], 'e3b81f06': [2400, 1600], 'a9f4c270': [2400, 1602],
  'b5e07d3a': [2400, 1602], 'd81c6e2b': [2400, 1600], 'f2a6c901': [2400, 1600],
  'a4c3e8f7': [2400, 1600], 'c0f5d2a8': [2400, 1427], 'e7b2a5d4': [2400, 1600],
  '5b8e2c41': [2400, 1600], 'c93a6f12': [2400, 1597], '7d41e0b8': [2400, 1800],
  'e2f87a35': [2400, 1911], '48b1d9c6': [2400, 3000], 'a06c3e9f': [2400, 1602],
  'f5d2b710': [2400, 1602], '3c7f95ad': [2400, 1350], 'b9e41a07': [2400, 1339],
  '1fa8c6d2': [2400, 1600], 'd47b02e9': [2400, 1349], '62c0f4b3': [2400, 1600],
  '9e35d81a': [2400, 1800],
};
export const imageDims = (full: string): [number, number] => dims[full.slice(0, 8)] ?? [1376, 768];

export const IMG = {
  controlRoom: '9f97cb65',
  homeHero: '5b8e2c41',
  wall: 'fbe125c3',
  consoles: 'd655fdf6',
  plaza: '01d9d39a',
  airport: '091c32b7',
  dataHall: 'b430952e',
  perimeter: 'aab2466b',
  skyline: 'ea3200da',
  meeting: '49fc00ca',
  boardroom: '8d44d557',
  serverRoom: 'd4aba242',
  cabinet: '4f12248e',
  fieldTeam: 'f65d1848',
  racks: '4f9210de',
  camera: 'c4045ade',
  anpr: '6fb751f9',
  screening: 'd3df1f0b',
  turnstile: 'd7b70510',
  survey: '0685a2b8',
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
  patchPanel: 'c93a6f12',
  substation: '7d41e0b8',
  electrician: 'e2f87a35',
  drawings: '48b1d9c6',
  hotelLobby: 'a06c3e9f',
  connectorCheck: 'f5d2b710',
  earth: '3c7f95ad',
  cityWindow: 'b9e41a07',
  boardroomMics: '1fa8c6d2',
  serverTechs: 'd47b02e9',
  siteEngineer: '62c0f4b3',
  consultation: '9e35d81a',
} as const;
