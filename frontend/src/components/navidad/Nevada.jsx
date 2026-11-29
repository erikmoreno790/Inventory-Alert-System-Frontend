import { useState } from "react";

const SIMBOLOS = ["❄", "❅", "❆", "•"];
const aleatorio = (min, max) => min + Math.random() * (max - min);

const crearCopos = () => {
  // Menos copos en pantallas pequeñas (tablet/móvil) para cuidar el rendimiento
  const cantidad = window.innerWidth < 768 ? 18 : 32;
  return Array.from({ length: cantidad }, (_, i) => {
    const duracion = aleatorio(10, 22);
    return {
      id: i,
      simbolo: SIMBOLOS[i % SIMBOLOS.length],
      style: {
        left: `${aleatorio(0, 100)}%`,
        fontSize: `${aleatorio(10, 22)}px`,
        opacity: aleatorio(0.55, 0.95),
        animationDuration: `${duracion}s`,
        // Retraso negativo: los copos ya están repartidos al cargar la página
        animationDelay: `${-aleatorio(0, duracion)}s`,
        "--deriva": `${aleatorio(-80, 80)}px`,
        "--giro": `${aleatorio(-360, 360)}deg`,
      },
    };
  });
};

/** Copos de nieve cayendo. Decorativo: no recibe clics y se oculta con "reducir movimiento". */
export default function Nevada() {
  const [copos] = useState(crearCopos);
  return (
    <div className="nevada" aria-hidden="true">
      {copos.map((copo) => (
        <span key={copo.id} className="copo" style={copo.style}>
          {copo.simbolo}
        </span>
      ))}
    </div>
  );
}
