import esferaGrande from "../../assets/navidad/esfera-grande.svg";
import esferaPequena from "../../assets/navidad/esfera-pequena.svg";
import destello from "../../assets/navidad/destello-18.svg";

const ESFERAS = { verde: esferaGrande, vino: esferaPequena };

/**
 * Esfera navideña colgando de un hilo dorado (mismos recursos que la plantilla PDF).
 * @param {'verde'|'vino'} color
 * @param {number} hilo - Largo del hilo en px
 * @param {number} tamano - Diámetro de la esfera en px
 */
export default function AdornoColgante({ color = "verde", hilo = 24, tamano = 40, className = "" }) {
  const destelloTamano = Math.round(tamano * 0.32);
  return (
    <div className={`adorno-colgante flex flex-col items-center pointer-events-none ${className}`} aria-hidden="true">
      <div style={{ width: 1, height: hilo, backgroundColor: "#d6b979" }} />
      <div style={{ width: tamano * 0.16, height: tamano * 0.11, backgroundColor: "#d6b979", borderRadius: 2 }} />
      <div className="relative" style={{ width: tamano, height: tamano, marginTop: -1 }}>
        <img src={ESFERAS[color]} alt="" width={tamano} height={tamano} />
        <img
          src={destello}
          alt=""
          width={destelloTamano}
          height={destelloTamano}
          className="absolute"
          style={{ left: (tamano - destelloTamano) / 2, top: (tamano - destelloTamano) / 2 }}
        />
      </div>
    </div>
  );
}
