export interface RewardObject {
  id: string;
  name: string;
  description: string;
  cost: number;
  imageId: string;
  imageHint: string;
}

export interface User {
  email: string;
  points: number;
  ownedObjects: {
    [key: string]: {
      revealed: number; // percentage from 0 to 100
    };
  };
}
