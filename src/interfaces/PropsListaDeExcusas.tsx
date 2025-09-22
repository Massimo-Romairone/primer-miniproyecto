import type { Excusa } from "../types/Excuse";

export interface PropsListaDeExcusas {
    excusas: Excusa[];
    eliminarExcusa: (id: string) => void;
}