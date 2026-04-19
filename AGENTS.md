# Oracle: Game Concept

**Oracle** is a minimalist, medieval-themed mobile puzzle game that explores the philosophical tension between **divine foreknowledge and human agency**. Players act as a "Destiny Engine," using indirect influence to guide characters through complex, interconnected paths.

---

### **Core Gameplay Mechanics**

* **The Future Paths (Vision):** "Projected Lines" show exactly where every character will walk. The game will start with just one character but more and more will be introduced.
* **Tools of Influence:** Players do not control characters directly but manipulate the environment to alter their "Path of Least Resistance."
    * **Structural:** Placing stones to block paths or toggling drawbridges.
    * **Temptations:** Placing gold pouches or bread stalls to lure characters away from their current path.
    * **Aversions:** Using fires or heralds to push characters away from specific tiles.
* **The Butterfly Effect:** Moving one object causes all projected paths to shift dynamically in real-time. Success often requires causing "collisions" between characters—such as a thief distracting a guard—to create the perfect opening for the Seeker.

---

### **Key Features**

* **Philosophical Narrative:** Levels are grouped into themes like *Determinism*, *The Social Contract*, and *The Problem of Evil*, challenging players to make moral trade-offs to achieve a "Golden Path".
* **Social Hierarchy AI:** Different units follow unique logic; for example, monks follow rigid routines, while guards patrol fixed loops.
* **The "Perfect Clear":** The ultimate goal is to find the singular timeline where every character on the grid reaches their desired destination safely.
* **Aesthetic:** A "Living Manuscript" style featuring stylized isometric terrain, cobblestone paths, and castle corridors.

---

### **Mobile Fit**

---
## Technology Stack & Architecture
* **Client Framework:** React Native. This framework will power the mobile UI, allowing us to leverage JavaScript/TypeScript for all frontend logic and interact with native mobile features (touch gestures).
* **Rendering:** Due to the abstract, grid-based nature of the puzzle, we will use a **Canvas-based rendering system** within React Native components. This avoids the overhead of full game engines while maintaining the necessary graphical flexibility for isometric drawing and path projection.
* **State Management:** A centralized, immutable store using **Redux Toolkit** must manage the game's state. The core logic will be encapsulated in a pure TypeScript service, the `GameEngine`, which is responsible for deterministic state transitions (the "Butterfly Effect").
* **Backend & Persistence:** We will utilize **Supabase** for all persistence needs. This provides a complete suite of services (database, authentication, real-time updates) that simplifies the backend setup while ensuring scalability.
* **Deployment:** The entire application will be deployed using **Netlify** for robust CI/CD and hosting capabilities.
* **Project Methodology:** All development must follow the phased approach detailed in [PLAN.md](./PLAN.md). References to specific phases and steps should follow the numbering convention (e.g., 1.1, 2.3).
