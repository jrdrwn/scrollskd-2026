export type FiguralShapeType =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "star"
  | "arrow"
  | "cross"
  | "hexagon"
  | "line"
  | "dot";

export type FiguralFillType = "solid" | "outline" | "striped" | "half";

export interface FiguralElement {
  shape: FiguralShapeType;
  fill?: FiguralFillType;
  rotation?: number; // degrees
  scale?: number; // 0.3 to 1.2
  x?: number; // 0 to 100
  y?: number; // 0 to 100
  color?: string;
  count?: number; // optional small dots/satellites
}

export interface FiguralCellSpec {
  elements: FiguralElement[];
  bg?: string;
  borderStyle?: "solid" | "dashed";
  label?: string;
  isBlank?: boolean;
}

export interface FiguralSpec {
  kind: "serial" | "analogi" | "matriks";
  /** For serial: 4 or 5 cells (last may be isBlank). For analogi: [A, B, C, blank]. For matriks: 9 cells (3x3, last isBlank). */
  cells: FiguralCellSpec[];
  /** Optional SVG choices for A-E multiple choice figural questions */
  optionCells?: Record<"A" | "B" | "C" | "D" | "E", FiguralCellSpec>;
  caption?: string;
}
