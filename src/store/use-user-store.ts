'use client';

import { create } from 'zustand';
import type { User } from '@/lib/types';
import { REWARD_OBJECTS } from '@/lib/data';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  addPoints: (amount: number) => void;
  spendPoints: (objectId: string, amount: number) => boolean;
}

const initialUser: User = {
  email: 'guest@delights.com',
  points: 100,
  ownedObjects: {},
};

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  login: (email) => {
    // In a real app, you'd fetch user data from a server.
    // Here we initialize a new user or load existing data.
    const ownedObjects = REWARD_OBJECTS.reduce((acc, obj) => {
        acc[obj.id] = { revealed: 0 };
        return acc;
    }, {} as User['ownedObjects']);
    
    set({
      isAuthenticated: true,
      user: {
        ...initialUser,
        email,
        ownedObjects,
      },
    });
  },
  logout: () => set({ isAuthenticated: false, user: null }),
  addPoints: (amount) => {
    set((state) => {
      if (!state.user) return {};
      return {
        user: { ...state.user, points: state.user.points + amount },
      };
    });
  },
  spendPoints: (objectId, amount) => {
    const user = get().user;
    if (!user || user.points < amount) {
      return false;
    }

    set((state) => {
      if (!state.user) return {};
      const objectState = state.user.ownedObjects[objectId] || { revealed: 0 };
      const totalCost = REWARD_OBJECTS.find(obj => obj.id === objectId)?.cost || 1;
      const revealIncrement = (amount / totalCost) * 100;

      const newRevealed = Math.min(100, objectState.revealed + revealIncrement);

      return {
        user: {
          ...state.user,
          points: state.user.points - amount,
          ownedObjects: {
            ...state.user.ownedObjects,
            [objectId]: { revealed: newRevealed },
          },
        },
      };
    });
    return true;
  },
}));
