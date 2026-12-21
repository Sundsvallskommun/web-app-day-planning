import { __DEV__ } from '@sk-web-gui/react';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// Hand-written until the backend exposes handler groups; replace with the generated data contract then.
interface HandlerGroup {
  id: string;
  name: string;
}

interface State {
  groups: HandlerGroup[];
  selectedGroupIds: string[];
}
interface Actions {
  setGroups: (groups: HandlerGroup[]) => void;
  toggleGroup: (groupId: string) => void;
  reset: () => void;
}

const initialState: State = {
  groups: [],
  selectedGroupIds: [],
};

export const useHandlerGroupStore = create<State & Actions>()(
  devtools(
    (set) => ({
      ...initialState,
      setGroups: (groups) => {
        set(() => ({ groups }));
      },
      toggleGroup: (groupId) => {
        set((state) => ({
          selectedGroupIds:
            state.selectedGroupIds.includes(groupId) ?
              state.selectedGroupIds.filter((selectedId) => selectedId !== groupId)
            : [...state.selectedGroupIds, groupId],
        }));
      },
      reset: () => {
        set(initialState);
      },
    }),
    { enabled: __DEV__ }
  )
);
