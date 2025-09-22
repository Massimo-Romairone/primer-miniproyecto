import type { PropsListaDeExcusas } from "../../interfaces/PropsListaDeExcusas";

function ListaDeExcusas({excusas, eliminarExcusa}: PropsListaDeExcusas) {
    return (
        <div className="lista-excusas">
            <h2>Lista de Excusas</h2>
            {excusas.length === 0 ? (
                <p>No hay excusas disponibles.</p>
        ) : (
                <ul>
                    {excusas.map((excusa) => (
                        <li key={excusa.id}>
                            {excusa.text}
                            <button onClick={() => eliminarExcusa(excusa.id)}>Eliminar</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ListaDeExcusas;