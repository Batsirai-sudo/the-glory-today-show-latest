// Mosaic pixel-grid transition between dark VideoSection and cream background.
// Each cell's shade is deterministic (sin-based) so it's stable across renders.

const COLS = 24;
const ROWS = 4;
const CELL_H = 44; // px per row

// Dark colour = #1a0520 (purple-black), light = #f7f4ee
// We interpolate between them per cell based on row + noise
function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

const DARK = hexToRgb("#1a0520");
const LIGHT = hexToRgb("#f7f4ee");

function cellColor(row: number, col: number): string {
  // Base t: 0 at top (dark) → 1 at bottom (light)
  const base = row / (ROWS - 1);
  // Add deterministic noise so cells aren't a clean gradient
  const noise =
    Math.sin(col * 2.1 + row * 3.7) * 0.18 +
    Math.sin(col * 0.9 - row * 1.4) * 0.12;
  const t = Math.max(0, Math.min(1, base + noise));

  const r = Math.round(DARK.r + (LIGHT.r - DARK.r) * t);
  const g = Math.round(DARK.g + (LIGHT.g - DARK.g) * t);
  const b = Math.round(DARK.b + (LIGHT.b - DARK.b) * t);
  return `rgb(${r},${g},${b})`;
}
//     grid-template-columns: repeat(24, 1fr);
    // grid-template-rows: repeat(4, 44px);
export default function MosaicDivider({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      aria-hidden
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, ${CELL_H}px)`,
        width: "100%",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: ROWS * COLS }).map((_, i) => {
        const row = Math.floor(i / COLS);
        const col = i % COLS;
        // reverse flips the gradient direction (light→dark instead of dark→light)
        const effectiveRow = reverse ? ROWS - 1 - row : row;
        return (
          <div
            key={i}
            style={{ backgroundColor: cellColor(effectiveRow, col) }}
          />
        );
      })}
    </div>
  );
}
