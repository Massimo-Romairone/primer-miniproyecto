import type { Excusa } from "../types/Excuse";

export interface PropsListaFavoritos {
  excusasFavoritas: Excusa[];
  guardarEnFavoritos: () => void;
  excusaActual: Excusa | null;
}