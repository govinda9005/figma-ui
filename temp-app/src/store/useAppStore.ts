import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Post } from '@/types';

interface AppState {
  localPosts: Record<number, Post[]>; // Grouped by userId
  addPost: (userId: number, post: Post) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      localPosts: {},
      addPost: (userId, post) =>
        set((state) => ({
          localPosts: {
            ...state.localPosts,
            [userId]: [post, ...(state.localPosts[userId] || [])],
          },
        })),
    }),
    {
      name: 'app-storage',
    }
  )
);
