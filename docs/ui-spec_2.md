# UI Spec

## Conway's Game of Life

Route: `/simulations/game-of-life`

## Primary Experience

The page is an interactive simulation tool. Users should be able to start with a
visible pattern, run it, pause it, step through generations, edit the grid, and
reset the board without leaving the page.

## Controls

- Play starts automatic simulation updates.
- Pause stops automatic simulation updates without changing the grid.
- Step advances exactly one generation.
- Randomize creates a new random grid and resets the generation count.
- Clear stops the simulation, clears all cells, and resets the generation count.
- Speed changes the automatic update rate.
- Cell size changes grid density and visual cell size.
- born specifies number of neighbors for a dead cell to become alive
- survice speciies number of neightbors for live cell to survive 

## Control States

- Play should be available whenever the simulation is paused.
- Pause should be available whenever the simulation is running.
- Step should work while paused or running.
- Clear should leave the simulation paused.
- Randomize should preserve the current running or paused state.
- Speed changes should take effect without requiring restart.
- Cell size changes should preserve cells that still fit within the resized grid.

## Drawing Interaction

Users can edit cells directly on the canvas.

- Click a dead cell to turn it alive.
- Click a live cell to turn it dead.
- Drag from a dead cell to draw live cells.
- Drag from a live cell to erase cells.
- Pointer input should work for mouse, touch, and pen.
- Drawing should not scroll the page while interacting with the canvas.

## Status Display

The interface should show:

- Current generation count.
- Current grid dimensions.
- Whether the simulation is running or paused.

## Accessibility

- Canvas must have an accessible label.
- Buttons must use clear visible labels.
- Sliders must have visible labels and current values.
- Interactive controls must be reachable by keyboard.
- Focus states should remain visible through browser defaults or custom styling.

## Error Handling

- If canvas rendering context is unavailable, the page should not crash.
- Pointer events outside the grid should be ignored.
- Invalid speed or cell size values should not be accepted by the controls.
