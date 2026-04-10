import { Exhibit } from './types';

export const EXHIBITS: Exhibit[] = [
  {
    id: 'sculpture-venus',
    name: 'Venus de Milo',
    description: 'An ancient Greek marble sculpture depicting Aphrodite, the goddess of love and beauty. Created between 150-125 BC, this masterpiece represents the pinnacle of Hellenistic artistry.',
    zone: { x: 200, y: 200, width: 120, height: 120 },
    displayPosition: { x: 260, y: 260 },
    icon: '🏛️',
    category: 'Classical Sculpture',
    year: '150-125 BC',
    artist: 'Alexandros of Antioch',
  },
  {
    id: 'painting-starry',
    name: 'The Starry Night',
    description: 'A swirling, dreamlike depiction of a night sky over a village. Van Gogh painted this masterwork while staying at the Saint-Paul-de-Mausole asylum in Saint-Rémy-de-Provence.',
    zone: { x: 850, y: 200, width: 120, height: 120 },
    displayPosition: { x: 910, y: 260 },
    icon: '🌙',
    category: 'Post-Impressionism',
    year: '1889',
    artist: 'Vincent van Gogh',
  },
  {
    id: 'artifact-rosetta',
    name: 'Rosetta Stone',
    description: 'A granodiorite stele inscribed with three versions of a decree. It provided the key to deciphering Egyptian hieroglyphs, unlocking millennia of ancient history.',
    zone: { x: 200, y: 850, width: 120, height: 120 },
    displayPosition: { x: 260, y: 910 },
    icon: '📜',
    category: 'Ancient Artifact',
    year: '196 BC',
    artist: 'Ptolemaic Dynasty',
  },
  {
    id: 'sculpture-david',
    name: 'David',
    description: 'Michelangelo\'s 17-foot marble statue represents the biblical hero before his battle with Goliath. A symbol of strength, youth, and human beauty.',
    zone: { x: 850, y: 850, width: 120, height: 120 },
    displayPosition: { x: 910, y: 910 },
    icon: '⚔️',
    category: 'Renaissance Sculpture',
    year: '1501-1504',
    artist: 'Michelangelo',
  },
  {
    id: 'painting-mona',
    name: 'Mona Lisa',
    description: 'The most famous portrait in the world, known for her enigmatic smile. Leonardo\'s mastery of sfumato technique creates an ethereal, lifelike quality.',
    zone: { x: 520, y: 520, width: 160, height: 160 },
    displayPosition: { x: 600, y: 600 },
    icon: '🖼️',
    category: 'Renaissance Painting',
    year: '1503-1519',
    artist: 'Leonardo da Vinci',
  },
];

// Wall/boundary rectangles for collision
export const WALLS: Array<{ x: number; y: number; w: number; h: number }> = [
  // Outer walls
  { x: 0, y: 0, w: 1200, h: 40 },
  { x: 0, y: 0, w: 40, h: 1200 },
  { x: 1160, y: 0, w: 40, h: 1200 },
  { x: 0, y: 1160, w: 1200, h: 40 },
  // Exhibit pedestals (slightly smaller than zones)
  { x: 230, y: 230, w: 60, h: 60 },
  { x: 880, y: 230, w: 60, h: 60 },
  { x: 230, y: 880, w: 60, h: 60 },
  { x: 880, y: 880, w: 60, h: 60 },
  { x: 570, y: 570, w: 60, h: 60 },
];
