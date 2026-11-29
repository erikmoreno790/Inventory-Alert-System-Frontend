import { createContext } from "react";

/**
 * Tema visual de la aplicación (CR-2026-004).
 * El tema es un ajuste general guardado en el backend (GET/PUT /configuracion/tema)
 * y se cachea en localStorage para aplicarlo antes de cargar React (ver index.html).
 */
export const TEMAS = { CLASICO: "clasico", NAVIDAD: "navidad" };
export const TEMA_POR_DEFECTO = TEMAS.NAVIDAD;

const CLAVE_TEMA = "tema";
const CLAVE_NIEVE_OCULTA = "nieve_oculta";

export const leerTemaGuardado = () => localStorage.getItem(CLAVE_TEMA) || TEMA_POR_DEFECTO;

export const aplicarTema = (tema) => {
  document.documentElement.classList.toggle("tema-navidad", tema === TEMAS.NAVIDAD);
  localStorage.setItem(CLAVE_TEMA, tema);
};

// Preferencia personal de cada dispositivo: ocultar la nieve sin cambiar el tema
export const leerNieveOculta = () => localStorage.getItem(CLAVE_NIEVE_OCULTA) === "1";
export const guardarNieveOculta = (oculta) =>
  oculta ? localStorage.setItem(CLAVE_NIEVE_OCULTA, "1") : localStorage.removeItem(CLAVE_NIEVE_OCULTA);

export const TemaContext = createContext(null);
