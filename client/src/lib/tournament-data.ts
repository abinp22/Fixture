export interface Team {
  id: string;
  name: string;
}

export const TEAMS: Team[] = [
  { id: 'boca', name: 'BOCA JUNIORS' },
  { id: 'bosco', name: 'TEAM BOSCO' },
  { id: 'hamood', name: 'HAMOOD FC' },
  { id: 'city', name: 'CITY FC KAVUNGAL' },
  { id: 'real', name: 'REAL FC' },
  { id: 'koottamanna', name: 'FC KOOTTAMANNA' },
  { id: 'royal', name: 'ROYAL FC' },
  { id: 'rose', name: 'TEAM ROSE FC' },
  { id: 'tfc', name: 'TFC' },
  { id: 'ludo', name: 'LUDO KING' },
];

export const SLOTS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export const FIXTURE_TEMPLATE = [
  { home: 'A', away: 'B' },
  { home: 'B', away: 'C' },
  { home: 'C', away: 'D' },
  { home: 'D', away: 'E' },
  { home: 'E', away: 'F' },
  { home: 'F', away: 'G' },
  { home: 'G', away: 'H' },
  { home: 'H', away: 'I' },
  { home: 'I', away: 'J' },
  { home: 'J', away: 'A' },
  { home: 'A', away: 'F' },
  { home: 'B', away: 'G' },
  { home: 'C', away: 'H' },
  { home: 'D', away: 'I' },
  { home: 'E', away: 'J' },
];
