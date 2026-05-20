export type CellGrid = boolean[][];

export type LifeRules = {
  birth: number[];
  survival: number[];
};

export const DEFAULT_LIFE_RULES: LifeRules = {
  birth: [3],
  survival: [2, 3],
};

export function createEmptyGrid(rows: number, columns: number): CellGrid {
  return Array.from({ length: rows }, () => Array(columns).fill(false));
}

export function createRandomGrid(
  rows: number,
  columns: number,
  density = 0.28,
): CellGrid {
  return Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => Math.random() < density),
  );
}

export function cloneGrid(grid: CellGrid): CellGrid {
  return grid.map((row) => [...row]);
}

export function resizeGrid(
  grid: CellGrid,
  rows: number,
  columns: number,
): CellGrid {
  return Array.from({ length: rows }, (_, rowIndex) =>
    Array.from(
      { length: columns },
      (_, columnIndex) => grid[rowIndex]?.[columnIndex] ?? false,
    ),
  );
}

export function countLiveNeighbors(
  grid: CellGrid,
  row: number,
  column: number,
): number {
  let count = 0;

  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
      if (rowOffset === 0 && columnOffset === 0) {
        continue;
      }

      const neighborRow = row + rowOffset;
      const neighborColumn = column + columnOffset;

      if (grid[neighborRow]?.[neighborColumn]) {
        count += 1;
      }
    }
  }

  return count;
}

export function nextGeneration(
  grid: CellGrid,
  rules = DEFAULT_LIFE_RULES,
): CellGrid {
  return grid.map((row, rowIndex) =>
    row.map((alive, columnIndex) => {
      const neighbors = countLiveNeighbors(grid, rowIndex, columnIndex);

      if (alive) {
        return rules.survival.includes(neighbors);
      }

      return rules.birth.includes(neighbors);
    }),
  );
}
