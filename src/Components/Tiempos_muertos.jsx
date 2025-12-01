import React, { useState, useEffect } from "react";
import data_Equipos from "../data_equipos.json";

export default function Tiempos_muertos() {
  console.log(data_Equipos);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paroIndex, setParoIndex] = useState(0);

  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  const handleClick = (item,index) => {
    setEquipoSeleccionado(item);
    setIsModalOpen(true);
    setParoIndex(index)
    console.log(index);
    
  };

  const handleSelectTipo = (tipo) => {
    console.log("Equipo:", equipoSeleccionado, "Tipo seleccionado:", tipo);
    setIsModalOpen(false);
    // Aquí podrías abrir otro modal, cambiar estado en BD, etc.
  };

  // Para cerrar al presionar ESC
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && setIsModalOpen(false);
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div>
      <p className="text-center font-semibold ">Tiempo no Útil</p>

      <div className="w-full rounded-md border border-gray-500 min-h-12"></div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {data_Equipos.Tipo_Paros.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleClick(item,index)}
            className="px-4 py-3 bg-neutral-300 hover:bg-blue-700 transition-all
                       text-gray-900 hover:text-white rounded-2xl shadow-md 
                       hover:scale-105 active:scale-95 
                       font-medium text-sm md:text-base"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Modal con overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
          onClick={() => setIsModalOpen(false)} // Cierra al clicar fuera
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-6 w-80 flex flex-col gap-4 relative"
            onClick={(e) => e.stopPropagation()} // Evita cierre al hacer clic dentro
          >
            {/* Botón X */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>

            {/* Título */}
            <h2 className="text-center text-lg font-semibold">
              Tipo de paralización
            </h2>

            {/* Grid de botones */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
              {data_Equipos.Paros[paroIndex].map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleClick(item)}
                  className="px-4 py-3 bg-neutral-300 hover:bg-blue-700 transition-all
                       text-gray-900 hover:text-white rounded-2xl shadow-md 
                       hover:scale-105 active:scale-95 
                       font-medium text-sm md:text-base"
                >
                  {item}
                </button>
              ))}
            </div>
          
          </div>
        </div>
      )}
    </div>
  );
}
