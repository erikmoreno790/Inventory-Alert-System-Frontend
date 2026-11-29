import logotipo from "../../assets/navidad/logotipo.png";
import marcaAgua from "../../assets/navidad/marca-agua.jpg";
import esferaGrande from "../../assets/navidad/esfera-grande.svg";
import esferaPequena from "../../assets/navidad/esfera-pequena.svg";
import destello18 from "../../assets/navidad/destello-18.svg";
import destello14 from "../../assets/navidad/destello-14.svg";
import destello10 from "../../assets/navidad/destello-10.svg";
import { formatDateLongLocal } from "../../utils/dateUtils";

/*
 * Vista en pantalla de la cotización con la plantilla navideña.
 * Réplica del frame de Figma "Cotizacion #2732 · Navidad" (794 x 1123 px = A4) y del PDF
 * que genera el backend (pdfNavidad.js). Es un documento con diseño fijo, por eso usa los
 * colores exactos de la plantilla en lugar de la paleta de Tailwind.
 */

const DM = "font-['DM_Sans'] [font-variation-settings:'opsz'_14]";
const CORMORANT = "font-['Cormorant_Garamond'] font-medium";

const COLOR_ESTADO = {
  pendiente: "bg-[#772e3d]",
  aprobada: "bg-[#245547]",
  rechazada: "bg-[#5d6c63]",
};

const formatCurrency = (value) => {
  const n = Number(value) || 0;
  return `$ ${n.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

// En noviembre y diciembre se desea un próspero año siguiente (igual que el PDF)
const anioSaludo = () => {
  const hoy = new Date();
  return hoy.getMonth() >= 10 ? hoy.getFullYear() + 1 : hoy.getFullYear();
};

const Dato = ({ etiqueta, valor, ancho, negrita = false }) => (
  <div className="flex items-baseline h-[27px]">
    <span className={`${DM} shrink-0 text-[12px] leading-[1.3] text-[#5d6c63]`} style={{ width: ancho.etiqueta }}>
      {etiqueta}:
    </span>
    <span
      className={`${DM} truncate text-[13px] leading-[1.3] text-[#18392f] ${negrita ? "font-bold" : "font-medium"}`}
      style={{ width: ancho.valor }}
    >
      {valor || "N/A"}
    </span>
  </div>
);

const Encabezado = ({ quotation }) => {
  const estatus = quotation.estatus || "Pendiente";
  return (
    <header className="relative h-[240px] w-full shrink-0 bg-[#123d32]">
      <img src={logotipo} alt="Logo Frenos y Servicios del Valle" className="absolute left-[42px] top-[28px] size-[66px] object-contain" />
      <p className={`${DM} absolute left-[124px] top-[31px] w-[430px] text-[21px] font-bold leading-[1.3] text-[#fbf8f0]`}>
        Frenos y Servicios del Valle
      </p>
      <p className={`${DM} absolute left-[124px] top-[62px] w-[430px] text-[11.5px] leading-[1.3] text-[#fbf8f0]`}>
        Cra. 16 No. 23-35 Av Pastrana, Valledupar
      </p>
      <p className={`${DM} absolute left-[44px] top-[110px] w-[550px] text-[11.5px] leading-[1.3] text-[#fbf8f0]`}>
        +57 315 886 8625 | frenosyserviciosdelvalle@hotmail.com
      </p>
      <div className="absolute left-[44px] top-[143px] h-px w-[518px] bg-[#d6b979]" />
      <h1 className={`${CORMORANT} absolute left-[42px] top-[160px] w-[500px] truncate text-[45px] leading-[1.3] text-[#fbf8f0]`}>
        Cotizacion #{quotation.id_cotizacion}
      </h1>
      <span
        className={`${DM} absolute left-[619px] top-[183px] flex h-[29px] w-[131px] items-center justify-center rounded-[14.5px] text-[12px] font-medium leading-[1.3] text-[#fbf8f0] ${
          COLOR_ESTADO[estatus.toLowerCase()] || COLOR_ESTADO.pendiente
        }`}
      >
        {estatus}
      </span>

      {/* Adornos */}
      <div aria-hidden="true">
        <div className="absolute left-[668px] top-0 h-[51px] w-[0.8px] bg-[#d6b979]" />
        <div className="absolute left-[663px] top-[51px] h-[7px] w-[10px] rounded-[2px] bg-[#d6b979]" />
        <img src={esferaGrande} alt="" className="absolute left-[634px] top-[56px] block" />
        <img src={destello18} alt="" className="absolute left-[657.16px] top-[79.16px] block" />
        <div className="absolute left-[737px] top-0 h-[17px] w-[0.8px] bg-[#d6b979]" />
        <div className="absolute left-[732px] top-[17px] h-[7px] w-[10px] rounded-[2px] bg-[#d6b979]" />
        <img src={esferaPequena} alt="" className="absolute left-[716px] top-[22px] block" />
        <img src={destello18} alt="" className="absolute left-[726.16px] top-[32.16px] block" />
        <img src={destello14} alt="" className="absolute left-[723.16px] top-[109.16px] block" />
        <img src={destello10} alt="" className="absolute left-[602.16px] top-[30.16px] block" />
      </div>
      <div className="absolute left-0 top-[237px] h-[3px] w-full bg-[#d6b979]" />
    </header>
  );
};

const TituloSeccion = ({ children, tamano = 25, className = "" }) => (
  <h2 className={`${CORMORANT} leading-[1.3] text-[#123d32] ${className}`} style={{ fontSize: tamano }}>
    {children}
  </h2>
);

const CotizacionNavidad = ({ quotation }) => {
  const items = quotation.items || [];
  const altoMinimoFila = items.length <= 3 ? 65 : 44;
  const tieneDescuento = Number(quotation.descuento) > 0;
  const kilometraje = quotation.kilometraje
    ? `${Number(quotation.kilometraje).toLocaleString("es-CO")} km`
    : "N/A";

  const columna1 = [
    { etiqueta: "Cliente", valor: quotation.nombre_cliente, negrita: true },
    { etiqueta: "NIT/CC", valor: quotation.nit_cc },
    { etiqueta: "Telefono", valor: quotation.telefono },
    { etiqueta: "Placa", valor: quotation.placa },
  ];
  const columna2 = [
    { etiqueta: "Vehiculo", valor: quotation.vehiculo },
    { etiqueta: "Kilometraje", valor: kilometraje },
    { etiqueta: "Mecanico", valor: quotation.nombre_mecanico },
    { etiqueta: "Fecha", valor: formatDateLongLocal(quotation.fecha) },
  ];
  if (quotation.segundo_mecanico) columna2.push({ etiqueta: "2do Mecanico", valor: quotation.segundo_mecanico });

  const condiciones = [
    { etiqueta: "Tiempo de Trabajo:", valor: quotation.tiempo_trabajo || "1 día" },
    { etiqueta: "Cotización Válida:", valor: quotation.validez_cotizacion || "5 días hábiles" },
    { etiqueta: "Garantía:", valor: quotation.garantia || "90 días" },
  ];

  const imagenes = quotation.imagenes || [];

  return (
    <div className="overflow-x-auto">
      <div className="mx-auto flex w-[794px] flex-col gap-6 [print-color-adjust:exact]">
        {/* ===================== Hoja 1: cotización ===================== */}
        <article className="relative flex min-h-[1123px] w-[794px] flex-col overflow-hidden bg-[#fbf8f0] shadow-2xl">
          <img
            src={marcaAgua}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-[44px] top-[274px] size-[706px] object-contain opacity-7 mix-blend-multiply"
          />
          <Encabezado quotation={quotation} />

          {/* Cliente y vehículo */}
          <section className="relative px-[44px] pt-[28px] pb-[21px]">
            <TituloSeccion tamano={23}>Informacion del Cliente y Vehiculo</TituloSeccion>
            <div className="mt-[7px] h-px w-full bg-[#dadacd]" />
            <div className="mt-[14px] flex">
              <div className="w-[376px]">
                {columna1.map((d) => (
                  <Dato key={d.etiqueta} {...d} ancho={{ etiqueta: 111, valor: 205 }} />
                ))}
              </div>
              <div>
                {columna2.map((d) => (
                  <Dato key={d.etiqueta} {...d} ancho={{ etiqueta: 111, valor: 219 }} />
                ))}
              </div>
            </div>
          </section>

          {/* Productos y servicios */}
          <section className="relative px-[44px] pt-[7px] pb-[9px]">
            <TituloSeccion>Productos y Servicios</TituloSeccion>
            <div className="mt-[11px] border-b border-[#dadacd]">
              <div className={`${DM} flex h-[35px] items-center bg-[#123d32] px-[12px] text-[11.5px] font-medium leading-[1.3] text-[#fbf8f0]`}>
                <span className="w-[350px] shrink-0">Descripcion</span>
                <span className="ml-[14px] w-[54px] shrink-0 text-center">Cant.</span>
                <span className="ml-[24px] w-[115px] shrink-0 text-right">Precio Unit.</span>
                <span className="ml-[21px] w-[104px] shrink-0 text-right">Total</span>
              </div>
              {items.length === 0 ? (
                <div className={`${DM} bg-[#f0f0e7] py-[16px] text-center text-[12.5px] text-[#5d6c63]`}>
                  No hay productos o servicios registrados
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={item.id_cotizacion_item ?? idx}
                    className={`${DM} flex items-start px-[12px] pt-[16px] pb-[16px] text-[13px] leading-[1.3] text-[#18392f] ${
                      idx % 2 === 0 ? "bg-[#f0f0e7]" : ""
                    }`}
                    style={{ minHeight: altoMinimoFila }}
                  >
                    <span className="w-[350px] shrink-0 pr-[2px] text-[12.5px]">{item.descripcion}</span>
                    <span className="ml-[14px] w-[54px] shrink-0 text-center">{item.cantidad}</span>
                    <span className="ml-[24px] w-[115px] shrink-0 text-right">{formatCurrency(item.precio_unitario)}</span>
                    <span className="ml-[21px] w-[104px] shrink-0 text-right font-bold">{formatCurrency(item.total)}</span>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Importes y saludo */}
          <section className="relative flex justify-between px-[44px] pb-[9px]">
            <div className="w-[338px] pt-[15px]">
              <div className="h-px w-[52px] bg-[#d6b979]" />
              <p className={`${CORMORANT} mt-[10px] text-[21px] leading-[1.15] text-[#772e3d]`}>
                Feliz navidad y prospero año {anioSaludo()} les desea Frenos y Servicios del Valle
              </p>
            </div>
            <div className={`${DM} w-[330px] pt-[10px] leading-[1.3]`}>
              <div className="flex items-baseline justify-between px-[12px]">
                <span className="text-[12px] text-[#5d6c63]">Subtotal:</span>
                <span className="text-[13px] font-medium text-[#18392f]">{formatCurrency(quotation.subtotal)}</span>
              </div>
              {tieneDescuento && (
                <div className="mt-[10px] flex items-baseline justify-between px-[12px]">
                  <span className="text-[12px] text-[#5d6c63]">Descuento:</span>
                  <span className="text-[13px] font-medium text-[#772e3d]">-{formatCurrency(quotation.descuento)}</span>
                </div>
              )}
              <div className="mt-[13px] flex h-[51px] items-center justify-between bg-[#772e3d] px-[16px] font-bold text-[#fbf8f0]">
                <span className="text-[15px]">TOTAL:</span>
                <span className="text-[23px]">{formatCurrency(quotation.total)}</span>
              </div>
            </div>
          </section>

          {/* Observaciones (no está en el diseño; mismo estilo que Condiciones) */}
          {quotation.observaciones && (
            <section className="relative px-[44px] pt-[11px] pb-[14px]">
              <TituloSeccion>Observaciones</TituloSeccion>
              <div className="mt-[6px] h-px w-full bg-[#d6b979]" />
              <p className={`${DM} mt-[13px] whitespace-pre-line text-[12px] leading-[1.5] text-[#18392f]`}>
                {quotation.observaciones}
              </p>
            </section>
          )}

          {/* Condiciones */}
          <section className="relative px-[44px] pt-[11px] pb-[19px]">
            <TituloSeccion>Condiciones</TituloSeccion>
            <div className="mt-[6px] h-px w-full bg-[#d6b979]" />
            <div className={`${DM} mt-[13px] flex leading-[1.3]`}>
              {condiciones.map((c, idx) => (
                <div key={c.etiqueta} className="flex">
                  {idx > 0 && <div className="mt-[4px] h-[37px] w-px bg-[#dadacd]" />}
                  <div className={idx === 0 ? "w-[223px]" : "w-[245px] pl-[22px]"}>
                    <p className="text-[11.5px] text-[#5d6c63]">{c.etiqueta}</p>
                    <p className="mt-[5px] truncate text-[17px] font-medium text-[#123d32]">{c.valor}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Firmas */}
          <section className={`${DM} relative px-[44px] pt-[18px] pb-[32px] leading-[1.3]`}>
            <div className="h-px w-full bg-[#dadacd]" />
            <div className="mt-[24px] flex gap-[86px]">
              {[
                { etiqueta: "Firma del Cliente:", nombre: quotation.nombre_cliente },
                { etiqueta: "Firma Autorizada:", nombre: "Frenos y Servicios del Valle" },
              ].map((f) => (
                <div key={f.etiqueta} className="w-[310px]">
                  <p className="text-[12px] font-medium text-[#5d6c63]">{f.etiqueta}</p>
                  <div className="mt-[52px] h-px w-full bg-[#123d32]" />
                  <p className="mt-[10px] truncate text-[12px] text-[#18392f]">{f.nombre}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pie legal: siempre al final de la hoja */}
          <PieLegal />
        </article>

        {/* ===================== Hoja 2: imágenes ===================== */}
        {imagenes.length > 0 && (
          <article className="relative flex min-h-[1123px] w-[794px] flex-col overflow-hidden bg-[#fbf8f0] shadow-2xl">
            <header className="relative h-[130px] shrink-0 bg-[#123d32]">
              <h2 className={`${CORMORANT} absolute left-[44px] top-[34px] w-[600px] truncate text-[38px] leading-[1.3] text-[#fbf8f0]`}>
                Imágenes de la Cotización #{quotation.id_cotizacion}
              </h2>
              <p className={`${DM} absolute left-[44px] top-[88px] text-[11.5px] leading-[1.3] text-[#fbf8f0]`}>
                {quotation.placa}  ·  {quotation.nombre_cliente}
              </p>
              <div aria-hidden="true">
                <div className="absolute left-[737px] top-0 h-[17px] w-[0.8px] bg-[#d6b979]" />
                <div className="absolute left-[732px] top-[17px] h-[7px] w-[10px] rounded-[2px] bg-[#d6b979]" />
                <img src={esferaPequena} alt="" className="absolute left-[716px] top-[22px] block" />
                <img src={destello18} alt="" className="absolute left-[726.16px] top-[32.16px] block" />
                <img src={destello10} alt="" className="absolute left-[602.16px] top-[30.16px] block" />
                <img src={destello14} alt="" className="absolute left-[723.16px] top-[88.16px] block" />
              </div>
              <div className="absolute left-0 top-[127px] h-[3px] w-full bg-[#d6b979]" />
            </header>
            <div
              className={`grid flex-1 auto-rows-fr gap-[16px] px-[44px] pt-[30px] pb-[24px] ${imagenes.length <= 2 ? "grid-cols-1" : "grid-cols-2"}`}
            >
              {imagenes.map((img, idx) => (
                <div
                  key={`${idx}-${img.url}`}
                  className={`flex min-h-0 items-center justify-center border border-[#dadacd] bg-[#f0f0e7] p-[8px] ${
                    imagenes.length > 2 && idx === imagenes.length - 1 && imagenes.length % 2 === 1 ? "col-span-2 mx-auto w-[345px]" : ""
                  }`}
                >
                  <img src={img.url} alt={`Imagen ${idx + 1} de la cotización`} className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
            <PieLegal />
          </article>
        )}
      </div>
    </div>
  );
};

const PieLegal = () => (
  <footer className={`${DM} relative mt-auto h-[118px] shrink-0 bg-[#123d32] px-[44px] pt-[26px] text-center leading-[1.3] text-[#fbf8f0]`}>
    <div className="h-px w-full bg-[#d6b979]" />
    <p className="mt-[19px] text-[12px] font-medium">(c) {new Date().getFullYear()} Frenos y Servicios del Valle</p>
    <p className="mt-[11px] text-[10.5px]">
      Desarrollado por Erik Moreno | erikmoreno790@gmail.com | WhatsApp: 302 751 5585
    </p>
  </footer>
);

export default CotizacionNavidad;
