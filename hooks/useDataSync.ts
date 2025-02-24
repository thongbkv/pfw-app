import { create, useStore } from "zustand";

interface DataSyncType {
  outdatedData: {
    [key: string]: boolean;
  };
  markOutdated: (name: string) => void;
  markUpdated: (name: string) => void;
}

export const dataSyncStore = create<DataSyncType>((set) => ({
  outdatedData: {},
  markOutdated: (name) =>
    set((state) => {
      state.outdatedData[name] = true;
      return {
        outdatedData: {...state.outdatedData}
      };
    }),
  markUpdated: (name) =>
    set((state) => {
      state.outdatedData[name] = false;
      return {
        outdatedData: {...state.outdatedData}
      };
    }),
}));

export const useDataSync = () => useStore(dataSyncStore);
