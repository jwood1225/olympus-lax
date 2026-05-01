export type Position = 'Attack' | 'Midfield' | 'Defense' | 'Goalie' | 'LSM' | 'DM';

export interface Player {
  name: string;
  number: number;
  position: Position;
  positionLabel: string;
  grade: 9 | 10 | 11 | 12;
  height?: string;
  weight?: string;
}

export interface StaffMember {
  name: string;
  role: string;
}

export const POSITION_ORDER: Position[] = ['Attack', 'Midfield', 'LSM', 'DM', 'Defense', 'Goalie'];

export const POSITION_FULL: Record<Position, string> = {
  Attack:   'Attack',
  Midfield: 'Midfield',
  LSM:      'Long-Stick Midfielder',
  DM:       'Defensive Midfield',
  Defense:  'Defense',
  Goalie:   'Goalie',
};

export const GRADE_LABEL: Record<number, string> = {
  9:  'Freshman',
  10: 'Sophomore',
  11: 'Junior',
  12: 'Senior',
};

export const players: Player[] = [
  { number: 0,  name: 'Andrew Borden',      position: 'Goalie',   positionLabel: 'G',       grade: 11 },
  { number: 1,  name: 'Thomas Ockey',        position: 'Defense',  positionLabel: 'D',       grade: 12 },
  { number: 2,  name: 'Henry Holtby',        position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 4,  name: 'Cameron Johnson',     position: 'Midfield', positionLabel: 'M, A',    grade: 11 },
  { number: 5,  name: 'Ben Stohlton',        position: 'Midfield', positionLabel: 'M',       grade: 12 },
  { number: 6,  name: 'James Cannon',        position: 'Attack',   positionLabel: 'A',       grade: 12 },
  { number: 7,  name: 'Alex Pugh',           position: 'Defense',  positionLabel: 'D',       grade: 12 },
  { number: 8,  name: 'Chase Taylor',        position: 'Midfield', positionLabel: 'M',       grade: 12 },
  { number: 9,  name: 'Talmage Beynon',      position: 'Attack',   positionLabel: 'A',       grade: 12 },
  { number: 10, name: 'Drake Woolley',       position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 11, name: 'Brigham Thompson',    position: 'Midfield', positionLabel: 'M',       grade: 12, height: "6'5\"", weight: '190 lbs' },
  { number: 12, name: 'Josh Henriod',        position: 'Midfield', positionLabel: 'M',       grade: 12 },
  { number: 13, name: 'Jameson Shepherd',    position: 'Midfield', positionLabel: 'M, A',    grade: 11 },
  { number: 14, name: 'Eli Rhees',           position: 'DM',       positionLabel: 'DM',      grade: 11 },
  { number: 15, name: 'Hank Leymaster',      position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 16, name: 'William Southwick',   position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 17, name: 'Drew Nelson',         position: 'Defense',  positionLabel: 'D',       grade: 11 },
  { number: 18, name: 'Spencer Jenkins',     position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 19, name: 'Kody Christensen',    position: 'Defense',  positionLabel: 'D, LSM',  grade: 11 },
  { number: 20, name: 'Ryker Clark',         position: 'Goalie',   positionLabel: 'G',       grade: 10 },
  { number: 21, name: 'Nate Thompson',       position: 'LSM',      positionLabel: 'LSM, D',  grade: 10 },
  { number: 22, name: 'Madden Rubsamen',     position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 23, name: 'Jacob Buxton',        position: 'Midfield', positionLabel: 'M',       grade: 11 },
  { number: 24, name: 'Will Taylor',         position: 'Attack',   positionLabel: 'A',       grade: 11 },
  { number: 25, name: 'Grant Alfandre',      position: 'Attack',   positionLabel: 'A',       grade: 10 },
  { number: 26, name: 'Xander Phillips',     position: 'Defense',  positionLabel: 'D',       grade: 10 },
  { number: 27, name: 'Henry Moffat',        position: 'DM',       positionLabel: 'DM, M',   grade: 10 },
  { number: 28, name: 'Will Knudson',        position: 'LSM',      positionLabel: 'LSM, D',  grade: 11 },
  { number: 30, name: 'Rune Sterbenz',       position: 'Attack',   positionLabel: 'A',       grade: 9  },
  { number: 32, name: 'Romney Rasmussen',    position: 'Midfield', positionLabel: 'M',       grade: 9  },
  { number: 33, name: 'Charlie Nydegger',    position: 'Attack',   positionLabel: 'A',       grade: 10 },
  { number: 34, name: 'Bennett Blaser',      position: 'Midfield', positionLabel: 'M',       grade: 10 },
  { number: 35, name: 'Jake Christensen',    position: 'Defense',  positionLabel: 'D',       grade: 10 },
  { number: 36, name: 'Kai Rossi',           position: 'Attack',   positionLabel: 'A',       grade: 10 },
  { number: 37, name: 'Daxton Davis',        position: 'Midfield', positionLabel: 'M',       grade: 10 },
  { number: 40, name: 'Taysom Madsen',       position: 'Goalie',   positionLabel: 'G',       grade: 9  },
  { number: 42, name: 'Ezra Matsumori',      position: 'Midfield', positionLabel: 'M, DM',   grade: 10 },
  { number: 44, name: 'Crue Lindsey',        position: 'Defense',  positionLabel: 'D',       grade: 10 },
  { number: 45, name: 'Lincoln Platt',       position: 'Midfield', positionLabel: 'M',       grade: 10 },
  { number: 53, name: 'Nash Goodick',        position: 'Attack',   positionLabel: 'A',       grade: 10 },
  { number: 55, name: 'Barrett Beck',        position: 'Midfield', positionLabel: 'M, A',    grade: 11 },
  { number: 66, name: 'Spencer Moffat',      position: 'LSM',      positionLabel: 'LSM, D',  grade: 9  },
  { number: 88, name: 'Greyer Thurgood',     position: 'Defense',  positionLabel: 'D',       grade: 9  },
  { number: 99, name: 'Cooper Christensen',  position: 'DM',       positionLabel: 'DM',      grade: 11 },
];

export const staff: StaffMember[] = [
  { name: 'Dimitri Savas',    role: 'Team Manager' },
  { name: 'Stephen Alfandre', role: 'Team Owner' },
];
