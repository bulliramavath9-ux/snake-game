import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    coverUrl: '', // Will use solid color + icon
    duration: 184,
    color: '#00f2ff', // Cyan
  },
  {
    id: '2',
    title: 'Cyber Streets',
    artist: 'Digital Echo',
    coverUrl: '',
    duration: 215,
    color: '#ff00ff', // Magenta
  },
  {
    id: '3',
    title: 'Void Runner',
    artist: 'Neural Beat',
    coverUrl: '',
    duration: 162,
    color: '#7000ff', // Purple
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 60;
