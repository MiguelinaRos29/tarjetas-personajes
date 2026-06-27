import { useState } from 'react';
import Tarjeta from './tarjeta';

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const agregar = () => {
    setPersonajes([...personajes, { nombre, descripcion }]);
    setNombre('');
    setDescripcion('');
  };

  const eliminar = (index) => {
    setPersonajes(personajes.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Mis Personajes</h1>
      <input
        placeholder="Nombre del personaje"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <button onClick={agregar}>Agregar</button>
      {personajes.map((p, index) => (
        <Tarjeta
          key={index}
          nombre={p.nombre}
          descripcion={p.descripcion}
          onEliminar={() => eliminar(index)}
        />
      ))}
    </div>
  );
}

export default App;