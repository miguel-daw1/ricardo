import usePersonaje from "./hook/usePersonaje"// Asegúrate que el index de la carpeta hook lo exporte
import { Card } from "./components";

function App() {
  // 1. Obtenemos los datos del "Cerebro" (Hook)
  const { persona } = usePersonaje();

  return (
    <>
        {persona.map((p) => (
          <Card 
            key={p.id} // Siempre usa una llave única
            nombre={p.nombre}
            imagen={p.imagen}
            estado={p.estado}
          />
        ))}
    </>
  );
}

export default App;