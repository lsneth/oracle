export const store = configureStore({
  reducer: {
    // State slices will be added here (e.g., ui, board, user)
    game: gameReducer, 
    // Add other global states here
  },
  // Optionally set middleware if needed, like logging or async handling
});

export type RootState = ReturnType<typeof store.getState>;
export type Dispatch = typeof store.dispatch;

export { store, RootState, Dispatch };
