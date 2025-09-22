import type { PropsGenerarExcusa } from "../../interfaces/PropsGenerarExcusa";

function GeneradorExcusa({ excusaActual, generarExcusaRandom }: PropsGenerarExcusa) {
  return (
    <div className="generador">
      <h2>Generar Excusa</h2>
      {excusaActual ? (
        <p>{excusaActual.text}</p>
      ) : (
        <p>No hay excusa generada aún</p>
      )}
      <button onClick={generarExcusaRandom}>Generar excusa</button>
    </div>
  );
}

export default GeneradorExcusa;