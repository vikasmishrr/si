import { create } from "zustand";

export const useExperienceStore = create((set) => ({
  screen: "landing",
  carouselIndex: 0,
  autoPlay: false,
  watchedVideos: new Set(),

  setScreen: (screen) => set({ screen }),
  setCarouselIndex: (carouselIndex) => set({ carouselIndex, autoPlay: false }),
  setAutoPlay: (autoPlay) => set({ autoPlay }),
  goToVideo: (id) =>
    set({ screen: "carousel", carouselIndex: id - 1, autoPlay: true }),
  markWatched: (id) =>
    set((state) => ({
      watchedVideos: new Set([...state.watchedVideos, id]),
    })),
  restart: () =>
    set({
      screen: "landing",
      carouselIndex: 0,
      autoPlay: false,
      watchedVideos: new Set(),
    }),
}));
