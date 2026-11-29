import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../api";
import Nevada from "../components/navidad/Nevada";
import {
  TEMAS,
  TemaContext,
  aplicarTema,
  guardarNieveOculta,
  leerNieveOculta,
  leerTemaGuardado,
} from "./tema";

export default function TemaProvider({ children }) {
  const [tema, setTema] = useState(leerTemaGuardado);
  const [guardando, setGuardando] = useState(false);
  const [nieveOculta, setNieveOculta] = useState(leerNieveOculta);

  useEffect(() => {
    aplicarTema(tema);
  }, [tema]);

  // Con sesión iniciada, el tema del servidor manda (lo decide un administrador)
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    api
      .get("/configuracion/tema")
      .then(({ data }) => {
        if (Object.values(TEMAS).includes(data?.tema)) setTema(data.tema);
      })
      .catch(() => {
        /* Sin conexión: se conserva el tema guardado en el dispositivo */
      });
  }, []);

  const cambiarTema = useCallback(async (nuevo) => {
    setGuardando(true);
    try {
      const { data } = await api.put("/configuracion/tema", { tema: nuevo });
      setTema(data.tema);
    } finally {
      setGuardando(false);
    }
  }, []);

  const alternarNieve = useCallback(() => {
    setNieveOculta((oculta) => {
      guardarNieveOculta(!oculta);
      return !oculta;
    });
  }, []);

  const valor = useMemo(
    () => ({
      tema,
      esNavidad: tema === TEMAS.NAVIDAD,
      cambiarTema,
      guardando,
      nieveOculta,
      alternarNieve,
    }),
    [tema, cambiarTema, guardando, nieveOculta, alternarNieve]
  );

  return (
    <TemaContext.Provider value={valor}>
      {children}
      {tema === TEMAS.NAVIDAD && !nieveOculta && <Nevada />}
    </TemaContext.Provider>
  );
}
