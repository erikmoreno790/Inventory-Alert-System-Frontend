import { useState } from "react";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import "../components/styles/styles.css";
import {
  Menu,
  Home,
  Package,
  ClipboardList,
  Bell,
  LogOut,
  FileText,
  Wrench,
  Users,
  AlertTriangle,
  Search,
  Camera,
  TreePine,
  Snowflake,
  Sparkles,
} from "lucide-react";
import AdornoColgante from "./navidad/AdornoColgante";
import useTema from "../theme/useTema";
import { TEMAS } from "../theme/tema";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const { esNavidad, cambiarTema, guardando, nieveOculta, alternarNieve } = useTema();
  const esAdmin = JSON.parse(localStorage.getItem("user") || "{}").rol === "admin";

  const toggleSidebar = () => setIsOpen(!isOpen);

  const alternarModoNavideno = async () => {
    try {
      await cambiarTema(esNavidad ? TEMAS.CLASICO : TEMAS.NAVIDAD);
    } catch (err) {
      alert(err.response?.data?.message || "No se pudo cambiar el tema");
    }
  };

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
    {
      to: "/cotizacion",
      label: "Nueva Cotización",
      icon: <Wrench size={18} />,
    },
    {
      to: "/historial-cotizaciones",
      label: "Historial de Cotizaciones",
      icon: <FileText size={18} />,
    },
    {
      to: "/scanner",
      label: "Escanear Repuesto",
      icon: <Camera size={18} />,
    },
    {
      to: "/inventario/nuevo",
      label: "Nuevo Repuesto",
      icon: <Package size={18} />,
    },
    { to: "/inventario", label: "Buscar Repuesto", icon: <Search size={18} /> },
    {
      to: "/reportes",
      label: "Reportes",
      icon: <FileText size={18} />,
    },
    {
      to: "/inventario/movimientos",
      label: "Historial Entradas/Salidas",
      icon: <ClipboardList size={18} />,
    },
    { to: "/alertas", label: "Alertas", icon: <Bell size={18} /> },
    {
      to: "/alertas/configuracion",
      label: "Configurar Alertas",
      icon: <AlertTriangle size={18} />,
    },
    { to: "/usuarios", label: "Usuarios", icon: <Users size={18} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <>
      {/* Botón hamburguesa - solo móviles */}
      <button
        className="md:hidden p-2 fixed top-4 left-4 z-50 bg-gray-900 text-white rounded-lg shadow-md hover:bg-gray-800"
        onClick={toggleSidebar}
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <div
        className={`sidebar-container fixed top-0 left-0 h-full w-64 bg-linear-to-b from-gray-900 via-gray-800 to-gray-700 text-gray-200 shadow-xl transform transition-transform duration-300 z-40 flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0`}
      >
        {/* Encabezado */}
        <div className="relative p-5 flex flex-col items-center justify-center border-b border-gray-700">
          {esNavidad && (
            <>
              <AdornoColgante color="verde" hilo={18} tamano={34} className="absolute top-0 left-5" />
              <AdornoColgante color="vino" hilo={34} tamano={24} className="absolute top-0 left-14" />
              <AdornoColgante color="vino" hilo={10} tamano={26} className="absolute top-0 right-6" />
              <Sparkles size={14} className="absolute top-16 right-14 text-amber-300" aria-hidden="true" />
            </>
          )}
          <img src={logo} alt="Logo" className="relative h-20 w-20 rounded-full" />
          {esNavidad && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium tracking-wide text-amber-300">
              <TreePine size={14} aria-hidden="true" />
              Felices fiestas
              <TreePine size={14} aria-hidden="true" />
            </p>
          )}
        </div>

        {/* Navegación */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <nav className="mt-4 flex flex-col space-y-1">
            {links.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center px-4 py-2 rounded-lg mx-2 transition
                    ${
                      active
                        ? "nav-link-activo bg-blue-600 text-white font-semibold shadow-sm"
                        : "hover:bg-gray-600 hover:text-white"
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span
                    className={`mr-3 ${
                      active ? "text-white" : "nav-link-icono text-blue-300"
                    }`}
                  >
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              );
            })}

            {/* 🎄 Tema navideño: el admin lo activa para todos; la nieve es opción de cada dispositivo */}
            <div className="mx-2 mt-4 pt-3 border-t border-gray-700 space-y-1">
              {esAdmin && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={esNavidad}
                  onClick={alternarModoNavideno}
                  disabled={guardando}
                  title="Aplica el tema navideño a la app y a los PDF de cotización para todos los usuarios"
                  className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-gray-600 transition disabled:opacity-60"
                >
                  <span className="flex items-center gap-3">
                    <TreePine size={18} className="text-green-300" />
                    Modo navideño
                  </span>
                  <span className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${esNavidad ? "bg-amber-400" : "bg-gray-500"}`}>
                    <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${esNavidad ? "translate-x-4" : "translate-x-0.5"}`} />
                  </span>
                </button>
              )}
              {esNavidad && (
                <button
                  type="button"
                  onClick={alternarNieve}
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-600 transition text-sm"
                >
                  <Snowflake size={18} className="text-sky-200" />
                  {nieveOculta ? "Mostrar nieve" : "Ocultar nieve"}
                </button>
              )}
            </div>

            {/* 🔹 Botón Cerrar sesión integrado */}
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 mx-2 mt-1 mb-4 rounded-lg text-red-400 hover:text-white hover:bg-red-600 transition"
            >
              <LogOut className="mr-3" size={18} />
              Cerrar sesión
            </button>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
