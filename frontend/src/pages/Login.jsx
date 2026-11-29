import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { TreePine, Gift } from "lucide-react";
import useTema from "../theme/useTema";
import AdornoColgante from "../components/navidad/AdornoColgante";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { esNavidad } = useTema();

  // Limpiar localStorage al montar el componente de login
  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Limpiar errores previos

    try {
      const res = await api.post("/auth/login", { email, password });

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        // Usar window.location para forzar recarga completa
        window.location.href = "/dashboard";
      } else {
        setError("Respuesta del servidor inválida");
      }
    } catch (err) {
      console.error("Error en login:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Error al iniciar sesión. Verifica tus credenciales."
      );
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-900 overflow-hidden px-4">
      {esNavidad && (
        <div className="absolute inset-x-0 top-0 flex justify-center gap-10 sm:gap-16">
          <AdornoColgante color="vino" hilo={40} tamano={36} />
          <AdornoColgante color="verde" hilo={90} tamano={56} />
          <AdornoColgante color="vino" hilo={20} tamano={30} className="hidden sm:flex" />
          <AdornoColgante color="verde" hilo={60} tamano={44} />
        </div>
      )}
      <div className={`relative bg-gray-800 text-white p-6 rounded-lg shadow-lg w-full max-w-md ${esNavidad ? "border-t-4 border-amber-400" : ""}`}>
        <h1 className="text-2xl font-bold mb-4 text-center text-amber-400 flex items-center justify-center gap-2">
          {esNavidad && <TreePine size={24} aria-hidden="true" />}
          Iniciar Sesión
          {esNavidad && <TreePine size={24} aria-hidden="true" />}
        </h1>
        {esNavidad && (
          <p className="text-amber-200 mb-2 text-center flex items-center justify-center gap-2 text-sm">
            <Gift size={16} aria-hidden="true" />
            Felices fiestas les desea Frenos y Servicios del Valle
          </p>
        )}
        <p className="text-gray-400 mb-6 text-center">
          Por favor, ingresa tus credenciales
        </p>
        {error && (
          <div className="bg-red-500 text-white px-4 py-3 rounded-md mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-700 text-white placeholder-gray-400 px-4 py-2 rounded-md my-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-700 text-white placeholder-gray-400 px-4 py-2 rounded-md my-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            required
          />

          <div className="flex items-center justify-center mb-4 mt-4">
            <button
              type="submit"
              className="bg-amber-500 text-white px-4 py-2 rounded-md hover:bg-amber-600 transition-colors duration-300"
            >
              Iniciar Sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
