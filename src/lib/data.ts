import type { RewardObject } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function getImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}

export const REWARD_OBJECTS: RewardObject[] = [
  {
    id: 'gem',
    name: 'Sparkling Gem',
    description: 'A rare gem that glitters with an otherworldly light.',
    cost: 500,
    imageId: getImage('gem')?.imageUrl ?? '',
    imageHint: getImage('gem')?.imageHint ?? 'gem',
  },
  {
    id: 'star',
    name: 'Fallen Star',
    description: "A piece of the night sky, warm to the touch.",
    cost: 750,
    imageId: getImage('star')?.imageUrl ?? '',
    imageHint: getImage('star')?.imageHint ?? 'star',
  },
  {
    id: 'key',
    name: 'Golden Key',
    description: 'Unlocks a mysterious chest. What could be inside?',
    cost: 300,
    imageId: getImage('key')?.imageUrl ?? '',
    imageHint: getImage('key')?.imageHint ?? 'key',
  },
  {
    id: 'crown',
    name: 'Royal Crown',
    description: 'A crown fit for a king or queen. It hums with ancient power.',
    cost: 1200,
    imageId: getImage('crown')?.imageUrl ?? '',
    imageHint: getImage('crown')?.imageHint ?? 'crown',
  },
  {
    id: 'potion',
    name: 'Magic Potion',
    description: 'A bubbling concoction with unknown effects. Drink with caution!',
    cost: 400,
    imageId: getImage('potion')?.imageUrl ?? '',
    imageHint: getImage('potion')?.imageHint ?? 'potion',
  },
  {
    id: 'amulet',
    name: 'Ancient Amulet',
    description: 'Protects the wearer from bad luck. Or so the legend says.',
    cost: 900,
    imageId: getImage('amulet')?.imageUrl ?? '',
    imageHint: getImage('amulet')?.imageHint ?? 'amulet',
  },
  {
    id: 'hourglass',
    name: 'Sands of Time',
    description: 'A small hourglass that seems to speed up and slow down time randomly.',
    cost: 1500,
    imageId: getImage('hourglass')?.imageUrl ?? '',
    imageHint: getImage('hourglass')?.imageHint ?? 'hourglass',
  },
  {
    id: 'telescope',
    name: 'Celestial Telescope',
    description: 'Look through it to see constellations and planets you never knew existed.',
    cost: 1000,
    imageId: getImage('telescope')?.imageUrl ?? '',
    imageHint: getImage('telescope')?.imageHint ?? 'telescope',
  }
];
