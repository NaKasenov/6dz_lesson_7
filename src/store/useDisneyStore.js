import { create } from "zustand";
import axios from "axios";

export const useDisneyStore = create((set) => ({
  characters: [],
  loading: false,

  fetchCharacters: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("https://api.disneyapi.dev/character");
      set({ characters: res.data.data, loading: false });
    } catch (error) {
      console.error("Ошибка:", error);
      set({ loading: false });
    }
  },

  searchCharacters: async (name) => {
    set({ loading: true });
    try {
      const res = await axios.get(
        `https://api.disneyapi.dev/character?name=${name}`,
      );

      const result = Array.isArray(res.data.data)
        ? res.data.data
        : [res.data.data];
      set({ characters: result, loading: false });
    } catch {
      set({ characters: [], loading: false });
    }
  },
}));
