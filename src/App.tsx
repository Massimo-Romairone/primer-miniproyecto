import { useEffect, useState } from 'react';
import type { Excusa } from './types/Excuse';
import './App.css'
import GeneradorExcusa from './components/ExcuseGenerator/GenerarExcusa';
import ListaFavoritos from './components/FavoriteExcuses/ListaFavoritos';
import ListaDeExcusas from './components/ExcuseList/ListaDeExcusas';
import FormularioExcusa from './components/ExcuseForm/ExcusaForm';

function App() {
  const [excusas, guardarExcusas] = useState<Excusa[]>(() => {
    const excusasGuardadas = localStorage.getItem("excusas");
    return excusasGuardadas ? JSON.parse(excusasGuardadas): [
      { id: '1', text: 'No hice la tarea porque mi perro abrió un canal de YouTube' },
      { id: '2', text: 'No fui a trabajar porque estaba ocupado viendo nubes' },
      { id: '3', text: 'Llegué tarde porque mi gato estaba durmiendo en la puerta' },
      { id: '4', text: 'No pude asistir a la reunión porque estaba atrapado en un videojuego' },
      { id: '5', text: 'No entregué el informe porque mi computadora decidió actualizarse justo antes de enviarlo' },
    ];
  });

  useEffect(() => {
    localStorage.setItem("excusas", JSON.stringify(excusas));
  }, [excusas]);

  const [excusasFavoritas, guardarExcusasFavoritas] = useState<Excusa[]>([]);
  const [excusaActual, guardarExcusaActual] = useState<Excusa | null>(null);

  const generarExcusaRandom = () => {
    if (excusas.length === 0) return;
    const randomIndex = Math.floor(Math.random() * excusas.length);
    guardarExcusaActual(excusas[randomIndex]);
  };

  const guardarEnFavoritos = () => {
    if (!excusaActual) return;
    if (!excusasFavoritas.find(e => e.id === excusaActual.id)) {
      guardarExcusasFavoritas([...excusasFavoritas, excusaActual]);
    }
  };

  const eliminarExcusa = (id: string) => {
    guardarExcusas(excusas.filter(excusa => excusa.id !== id));
  };  

  const agregarExcusa = (texto: string) => {
    const nuevaExcusa: Excusa = {
      id: crypto.randomUUID(),
      text: texto,
    };
    guardarExcusas([...excusas, nuevaExcusa]);
  };
  
  return (
  
    <>
      <h1 className='titulo'>Generador de Excusas Divertidas</h1>
      <div className="container">
        <GeneradorExcusa excusaActual={excusaActual} generarExcusaRandom={generarExcusaRandom}/>
        <ListaFavoritos excusasFavoritas={excusasFavoritas} guardarEnFavoritos={guardarEnFavoritos} excusaActual={excusaActual}/>
      </div>
      <div className='segundoContainer'>
        <FormularioExcusa agregarExcusa={agregarExcusa}/>
      </div>
      <ListaDeExcusas excusas={excusas} eliminarExcusa={eliminarExcusa}/>
    </>
    
  );
}

export default App
