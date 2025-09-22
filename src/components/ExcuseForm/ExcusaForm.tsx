import { useState } from "react";
import type { PropsExcusaForm } from "../../interfaces/PropsExcusaForm";

function FormularioExcusa({ agregarExcusa }: PropsExcusaForm) {
  const [texto, setTexto] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) return;

    agregarExcusa(texto);
    setTexto("");
  }

  return (
    <div className="form">
        <h2>Agregar excusas a la lista</h2>
        <form onSubmit={handleSubmit} className="form-excusa">
        <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe una nueva excusa..."
        />
        <button type="submit">Agregar</button>
        </form>
    </div>
  );
}

export default FormularioExcusa;