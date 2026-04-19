// src/store/gameSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { GridState } from '../types/grid'; // Placeholder type

// Define the initial state structure (to be refined later)
export interface GameState {
  grid: GridState; // The current state of the map/board
  isEngineRunning: boolean; // Controls simulation loop
  currentStep: number; // Tracks execution step index
  difficulty: 'easy' | 'medium' | 'hard';
}

// Placeholder reducer function
const gameSlice = createSlice({
  name: 'game',
  emptyReducer: (state) => ({
    grid: { /* Grid data structure placeholder */ },
    isEngineRunning: false,
    currentStep: 0,
    difficulty: 'easy',
  }),
  reducers: {
    // Action to initialize or load a new level
    loadLevel: (state, action: PayloadAction<{ levelId: string; mapData: any }>) => {
      state.grid = action.payload.mapData;
      state.isEngineRunning = false;
      state.currentStep = 0;
    },
    // Action for the GameEngine to advance one deterministic step
    advanceSimulationStep: (state) => {
      state.currentStep += 1;
      // Logic to update grid based on new path projections would go here
    },
    // Action for player interaction (e.g., placing a stone)
    addInfluenceTool: (state, action: PayloadAction<{ type: 'stone' | 'gold'; x: number; y: number }>) => {
      // Logic for placing influence and triggering a recalculation cycle
    },
  },
});

export const { loadLevel, advanceSimulationStep, addInfluenceTool } = gameSlice.actions;
export default gameSlice.reducer;
