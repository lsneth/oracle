## Project Plan: Oracle Implementation

This plan outlines the phased approach for developing "Oracle," guiding the team from foundational setup through core engine implementation, feature polish, and final deployment.

### 🗺️ Phase 1: Foundation and Setup
*Goal: Establish the full technical stack and a basic, functional representation of the game environment.*

1.  **Project Scaffolding:** Initialize the React Native project structure using TypeScript.
2.  **State Management:** Implement the core state system using Redux Toolkit for centralized, immutable state handling.
3.  **Backend Connection:** Set up basic Supabase integration for persistence (e.g., storing level data, user profiles).
4.  **Canvas Shell:** Create the base Canvas component in React Native to handle grid rendering and visual elements, without complex logic.

### ⚙️ Phase 2: Core Game Engine Development
*Goal: Implement the deterministic 'GameEngine' responsible for path projection and state transitions.*

1.  **Unit Modeling:** Define the unit database and their unique logical constraints (e.g., Monks' paths, Guards' loops).
2.  **Pathfinding Algorithm:** Integrate a robust pathfinding system (e.g., A*) capable of calculating paths across the grid.
3.  **Determinism Engine (`GameEngine`):** Develop the pure TypeScript service housing the core simulation logic. This must simulate character movement sequentially based on the current state.
4.  **Initial Simulation Loop:** Implement a mechanism to project full paths for all units and detect basic path conflicts.

### 🧩 Phase 3: Interaction and Puzzle Mechanics
*Goal: Introduce player influence, the puzzle objective, and the core 'Butterfly Effect' mechanic.*

1.  **Influence Tools Implementation:** Create components and state logic for placing and toggling objects (Stones, Gold, Fires, etc.).
2.  **User Interaction Logic:** Connect the React Native UI to the state, allowing players to interact with the grid (placing/removing objects).
3.  **Conflict Resolution:** Implement the central logic for the "Butterfly Effect." When an object is moved, the engine must recalculate *all* projected paths dynamically, simulating the change in the unit's "Path of Least Resistance."
4.  **Level Definition:** Implement the mechanism to load and interpret structured puzzle levels (map geometry, start/end points, unit placements).

### ✨ Phase 4: Polish, Polish, and Deployment
*Goal: Enhance UX, finalize narrative content, and prepare the application for mobile release.*

1.  **UI/UX Polish:** Refine the front-end to match the "Living Manuscript" aesthetic. Improve touch feedback and user flow around placing influence.
2.  **Narrative Grouping:** Implement the logic to manage different themed level groups (Determinism, Social Contract, Evil).
3.  **Testing and Validation:** Write unit and integration tests focusing heavily on the `GameEngine`'s determinism, ensuring that the core path logic never breaks.
4.  **Performance Optimization:** Profile the application, especially the path recalculation step, to ensure smooth, real-time performance on mobile devices.
5.  **Deployment:** Finalize build scripts, configure CI/CD pipelines (Netlify), and prepare the application for the App Store/Play Store.
***
File `PLAN.md` created successfully.