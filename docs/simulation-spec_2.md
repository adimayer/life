# Simulation Spec

## Conway's Game of Life

Route: `/simulations/game-of-life`

Rendering: HTML Canvas

Rules module: `src/app/simulations/game-of-life/lifeRules.ts`

## Rules

Each grid cell is either alive or dead. A generation advances by evaluating every
cell against its eight neighboring cells.

- A live cell survives when it has exactly 2 or 3 live neighbors.
- A live cell dies when it has fewer than 2 live neighbors.
- A live cell dies when it has more than 3 live neighbors.
- A dead cell becomes alive when it has exactly 3 live neighbors.
- All cells update at the same time from the previous generation.

Cells outside the current grid are treated as dead.

## Controls

- Play: starts automatic generation updates.
- Pause: stops automatic generation updates.
- Step: advances the simulation by one generation.
- Randomize: replaces the grid with a random live/dead pattern and resets the
  generation count.
- Clear: pauses the simulation, clears all live cells, and resets the generation
  count.
- Speed: adjusts generations per second.
- Cell size: changes rendered cell size and resizes the grid while preserving
  existing cells that still fit.

## Drawing

Users can click and drag on the canvas to edit cells.

- Clicking a dead cell starts draw mode and turns dragged-over cells alive.
- Clicking a live cell starts erase mode and turns dragged-over cells dead.
- Drawing uses pointer events and supports mouse, pen, and touch input.
