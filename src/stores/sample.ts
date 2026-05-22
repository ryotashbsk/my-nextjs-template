import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export const useSampleStore = create()(
  immer((set) => ({
    test: false,
    setTest(str: boolean) {
      set({
        test: str
      });
    }
  }))
);
