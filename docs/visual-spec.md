# Visual Spec

## Conway's Game of Life

Route: `/simulations/game-of-life`

## Layout

The page uses a workbench-style layout with the simulation as the primary
surface.

- Header spans the top of the page.
- Canvas sits in the main left content area on desktop.
- Controls sit in a right sidebar on desktop.
- Canvas and controls stack vertically on smaller screens.
- Page content is constrained to a readable maximum width.

## Canvas

The canvas should feel like a precise simulation surface.

- Canvas aspect ratio is 8:5.
- Background is light and neutral.
- Live cells are teal.
- Grid lines are subtle and visible without competing with live cells.
- The cursor indicates drawing interaction over the canvas.
- Canvas should resize responsively while preserving the simulation coordinate
  mapping.

## Controls

Controls should be compact and operational rather than decorative.

- Play is the primary action.
- Pause is a secondary strong action.
- Step, Randomize, and Clear are neutral utility actions.
- Speed and Cell size use sliders with visible current values.
- Buttons should have stable dimensions and avoid layout shift.

## Status

The page shows live simulation status near the header.

- Generation count is visible.
- Grid dimensions are visible.
- Running or paused state is visible.

## Color

The palette should stay balanced and utilitarian.

- Page background: pale green-gray.
- Primary action and live cells: teal.
- Secondary status accent: blue.
- Warning or state accent: rust orange.
- Panels: white.
- Borders: muted gray-green.
- Text: dark neutral.

## Typography

- Headline is prominent but not oversized for the tool layout.
- Control labels are compact and bold.
- Status values are easy to scan.
- Body copy is minimal.

## Responsive Behavior

- Desktop: canvas and control sidebar are side by side.
- Tablet and mobile: controls move below the canvas.
- Canvas remains wide enough to draw accurately.
- Text and buttons must not overlap or resize the layout unexpectedly.
