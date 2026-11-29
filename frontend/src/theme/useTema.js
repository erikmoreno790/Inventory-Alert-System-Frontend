import { useContext } from "react";
import { TemaContext } from "./tema";

/** @returns {{ tema: string, esNavidad: boolean, cambiarTema: (tema: string) => Promise<void>, guardando: boolean, nieveOculta: boolean, alternarNieve: () => void }} */
export default function useTema() {
  const contexto = useContext(TemaContext);
  if (!contexto) throw new Error("useTema debe usarse dentro de <TemaProvider>");
  return contexto;
}
