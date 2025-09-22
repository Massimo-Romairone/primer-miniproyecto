import type { PropsListaFavoritos } from "../../interfaces/PropsListaFavoritos";

function ListaFavoritos({ excusasFavoritas, guardarEnFavoritos, excusaActual }: PropsListaFavoritos) {
  return (
    <div className="favoritos">
      <h2>Excusas favoritas</h2>
      {excusasFavoritas.length > 0 ? (
        <ul>
          {excusasFavoritas.map((excusa) => (
            <li className="li-fav" key={excusa.id}>{excusa.text}</li>
          ))}
        </ul>
      ) : (
        <p>No hay excusas favoritas todavía</p>
      )}
      <button onClick={guardarEnFavoritos} disabled={!excusaActual}>
        Guardar favorita
      </button>
    </div>
  );
}

export default ListaFavoritos;