export interface Reading {
  id: string;
  value: number;
  timestamp: string; // ISO string
}

export interface Meter {
  id: string;
  name: string;
  readings: Reading[];
}
