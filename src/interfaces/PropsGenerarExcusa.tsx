import type { Excusa } from "../types/Excuse";

export interface PropsGenerarExcusa {
  excusaActual: Excusa | null;
  generarExcusaRandom: () => void;
}
