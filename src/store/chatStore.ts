import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UIMessage } from '@ai-sdk/react';

interface ChatStore {
  savedMessages: UIMessage[];
  setSavedMessages: (messages: UIMessage[]) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      savedMessages: [],
      setSavedMessages: (messages) => set({ savedMessages: messages }),
      clearMessages: () => set({ savedMessages: [] }),
    }),
    {
      name: 'projeto-casa-chat-storage',
    }
  )
);
