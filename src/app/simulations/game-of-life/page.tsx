"use client";

import {
  PointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CellGrid,
  cloneGrid,
  createEmptyGrid,
  createRandomGrid,
  DEFAULT_LIFE_RULES,
  nextGeneration,
  resizeGrid,
} from "./lifeRules";

const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 600;
const DEFAULT_CELL_SIZE = 12;
const DEFAULT_SPEED = 8;
const NEIGHBOR_COUNTS = Array.from({ length: 9 }, (_, index) => index);

function getGridSize(cellSize: number) {
  return {
    columns: Math.floor(CANVAS_WIDTH / cellSize),
    rows: Math.floor(CANVAS_HEIGHT / cellSize),
  };
}

function drawGrid(
  canvas: HTMLCanvasElement,
  grid: CellGrid,
  cellSize: number,
) {
  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  const width = grid[0]?.length ?? 0;
  const height = grid.length;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#f8fafc";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#0f766e";
  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      if (grid[row][column]) {
        context.fillRect(
          column * cellSize + 1,
          row * cellSize + 1,
          cellSize - 1,
          cellSize - 1,
        );
      }
    }
  }

  context.strokeStyle = "#dbe3e8";
  context.lineWidth = 1;

  for (let x = 0; x <= width * cellSize; x += cellSize) {
    context.beginPath();
    context.moveTo(x + 0.5, 0);
    context.lineTo(x + 0.5, height * cellSize);
    context.stroke();
  }

  for (let y = 0; y <= height * cellSize; y += cellSize) {
    context.beginPath();
    context.moveTo(0, y + 0.5);
    context.lineTo(width * cellSize, y + 0.5);
    context.stroke();
  }
}

export default function GameOfLifePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawModeRef = useRef<boolean | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [cellSize, setCellSize] = useState(DEFAULT_CELL_SIZE);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [isRunning, setIsRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [birthCounts, setBirthCounts] = useState(DEFAULT_LIFE_RULES.birth);
  const [survivalCounts, setSurvivalCounts] = useState(
    DEFAULT_LIFE_RULES.survival,
  );
  const { rows, columns } = useMemo(() => getGridSize(cellSize), [cellSize]);
  const rules = useMemo(
    () => ({
      birth: birthCounts,
      survival: survivalCounts,
    }),
    [birthCounts, survivalCounts],
  );
  const ruleLabel = useMemo(
    () => `B${birthCounts.join("") || "-"} / S${survivalCounts.join("") || "-"}`,
    [birthCounts, survivalCounts],
  );
  const [grid, setGrid] = useState(() => {
    const size = getGridSize(DEFAULT_CELL_SIZE);
    return createRandomGrid(size.rows, size.columns);
  });

  const paintCell = useCallback(
    (event: PointerEvent<HTMLCanvasElement>, forceValue?: boolean) => {
      const canvas = canvasRef.current;

      if (!canvas) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const column = Math.floor(
        ((event.clientX - rect.left) / rect.width) * columns,
      );
      const row = Math.floor(((event.clientY - rect.top) / rect.height) * rows);

      if (row < 0 || row >= rows || column < 0 || column >= columns) {
        return;
      }

      setGrid((currentGrid) => {
        const nextGrid = cloneGrid(currentGrid);
        nextGrid[row][column] = forceValue ?? !nextGrid[row][column];
        return nextGrid;
      });
    },
    [columns, rows],
  );

  const step = useCallback(() => {
    setGrid((currentGrid) => nextGeneration(currentGrid, rules));
    setGeneration((currentGeneration) => currentGeneration + 1);
  }, [rules]);

  const toggleRuleCount = (
    count: number,
    values: number[],
    setValues: (nextValues: number[]) => void,
  ) => {
    const nextValues = values.includes(count)
      ? values.filter((value) => value !== count)
      : [...values, count].sort((first, second) => first - second);

    setValues(nextValues);
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    drawGrid(canvas, grid, cellSize);
  }, [cellSize, grid]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      return;
    }

    intervalRef.current = window.setInterval(step, 1000 / speed);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning, speed, step]);

  return (
    <main className="min-h-screen bg-[#edf3f2] px-4 py-6 text-[#111827] sm:px-6 lg:px-8">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-3 border-b border-[#c8d6d2] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0f766e]">
              Interactive simulation
            </p>
            <h1 className="mt-2 text-3xl font-black sm:text-5xl">
              Conway&apos;s Game of Life
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm sm:flex">
            <div className="border-l-4 border-[#0f766e] bg-white px-4 py-3 shadow-sm">
              <p className="font-black">{generation}</p>
              <p className="text-[#52615d]">Generation</p>
            </div>
            <div className="border-l-4 border-[#2563eb] bg-white px-4 py-3 shadow-sm">
              <p className="font-black">
                {columns} x {rows}
              </p>
              <p className="text-[#52615d]">Grid</p>
            </div>
            <div className="border-l-4 border-[#c2410c] bg-white px-4 py-3 shadow-sm">
              <p className="font-black">{isRunning ? "Running" : "Paused"}</p>
              <p className="text-[#52615d]">State</p>
            </div>
            <div className="border-l-4 border-[#7c3aed] bg-white px-4 py-3 shadow-sm">
              <p className="font-black">{ruleLabel}</p>
              <p className="text-[#52615d]">Rules</p>
            </div>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="overflow-hidden border border-[#c8d6d2] bg-white shadow-sm">
            <canvas
              aria-label="Conway's Game of Life grid"
              className="block aspect-[8/5] w-full cursor-crosshair touch-none"
              height={CANVAS_HEIGHT}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                const canvas = canvasRef.current;
                const rect = canvas?.getBoundingClientRect();

                if (!canvas || !rect) {
                  return;
                }

                const column = Math.floor(
                  ((event.clientX - rect.left) / rect.width) * columns,
                );
                const row = Math.floor(
                  ((event.clientY - rect.top) / rect.height) * rows,
                );
                const shouldDraw = !grid[row]?.[column];
                drawModeRef.current = shouldDraw;
                paintCell(event, shouldDraw);
              }}
              onPointerEnter={(event) => {
                if (event.buttons === 1 && drawModeRef.current !== null) {
                  paintCell(event, drawModeRef.current);
                }
              }}
              onPointerMove={(event) => {
                if (event.buttons === 1 && drawModeRef.current !== null) {
                  paintCell(event, drawModeRef.current);
                }
              }}
              onPointerUp={() => {
                drawModeRef.current = null;
              }}
              onPointerCancel={() => {
                drawModeRef.current = null;
              }}
              ref={canvasRef}
              width={CANVAS_WIDTH}
            />
          </div>

          <aside className="border border-[#c8d6d2] bg-white p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-2">
              <button
                className="bg-[#0f766e] px-4 py-3 font-bold text-white transition hover:bg-[#0d665f] disabled:cursor-not-allowed disabled:bg-[#9ab8b4]"
                disabled={isRunning}
                onClick={() => setIsRunning(true)}
                type="button"
              >
                Play
              </button>
              <button
                className="bg-[#334155] px-4 py-3 font-bold text-white transition hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:bg-[#a4adb9]"
                disabled={!isRunning}
                onClick={() => setIsRunning(false)}
                type="button"
              >
                Pause
              </button>
              <button
                className="border border-[#c8d6d2] px-4 py-3 font-bold transition hover:bg-[#edf3f2]"
                onClick={step}
                type="button"
              >
                Step
              </button>
              <button
                className="border border-[#c8d6d2] px-4 py-3 font-bold transition hover:bg-[#edf3f2]"
                onClick={() => {
                  setGrid(createRandomGrid(rows, columns));
                  setGeneration(0);
                }}
                type="button"
              >
                Randomize
              </button>
              <button
                className="col-span-2 border border-[#c8d6d2] px-4 py-3 font-bold transition hover:bg-[#edf3f2]"
                onClick={() => {
                  setIsRunning(false);
                  setGrid(createEmptyGrid(rows, columns));
                  setGeneration(0);
                }}
                type="button"
              >
                Clear
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <fieldset>
                <legend className="text-sm font-bold">
                  Born neighbors
                </legend>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {NEIGHBOR_COUNTS.map((count) => (
                    <button
                      aria-pressed={birthCounts.includes(count)}
                      className={`h-10 border text-sm font-bold transition ${
                        birthCounts.includes(count)
                          ? "border-[#0f766e] bg-[#0f766e] text-white"
                          : "border-[#c8d6d2] hover:bg-[#edf3f2]"
                      }`}
                      key={`birth-${count}`}
                      onClick={() =>
                        toggleRuleCount(count, birthCounts, setBirthCounts)
                      }
                      type="button"
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-bold">
                  Survive neighbors
                </legend>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {NEIGHBOR_COUNTS.map((count) => (
                    <button
                      aria-pressed={survivalCounts.includes(count)}
                      className={`h-10 border text-sm font-bold transition ${
                        survivalCounts.includes(count)
                          ? "border-[#0f766e] bg-[#0f766e] text-white"
                          : "border-[#c8d6d2] hover:bg-[#edf3f2]"
                      }`}
                      key={`survival-${count}`}
                      onClick={() =>
                        toggleRuleCount(
                          count,
                          survivalCounts,
                          setSurvivalCounts,
                        )
                      }
                      type="button"
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="block">
                <span className="flex items-center justify-between text-sm font-bold">
                  <span>Speed</span>
                  <span>{speed} generations/sec</span>
                </span>
                <input
                  className="mt-3 w-full accent-[#0f766e]"
                  max="30"
                  min="1"
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  type="range"
                  value={speed}
                />
              </label>

              <label className="block">
                <span className="flex items-center justify-between text-sm font-bold">
                  <span>Cell size</span>
                  <span>{cellSize}px</span>
                </span>
                <input
                  className="mt-3 w-full accent-[#0f766e]"
                  max="24"
                  min="6"
                  onChange={(event) => {
                    const nextCellSize = Number(event.target.value);
                    const size = getGridSize(nextCellSize);

                    setCellSize(nextCellSize);
                    setGrid((currentGrid) =>
                      resizeGrid(currentGrid, size.rows, size.columns),
                    );
                  }}
                  step="2"
                  type="range"
                  value={cellSize}
                />
              </label>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
