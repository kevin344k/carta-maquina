import React, { useState } from "react";
import data from "../data.json";
import NumberFlow from '@number-flow/react'
import TimePickerModal from "./TimePickerModal";
import TablaParos from "./TablaParos";
import Tiempos_muertos from "./Tiempos_muertos";
export default function ElegantProductionForm() {
  const [formData, setFormData] = useState({});


const [showModal, setShowModal] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario enviado");
  };

  const [selected, setSelected] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <form
        onSubmit={handleSubmit}
        autoComplete="Off"
        className="bg-white shadow-lg rounded-xl p-5 w-full max-w-5xl border border-gray-200"
      >
        <div className="flex justify-between ">
          <div className="flex gap-4 items-end">
            <label className=" text-gray-600 text-center font-medium mb-1">
              Doc N°
            </label>
            <input
              type="text"
              name="doc"
              value={"xxxx-xxxx-xxxx-x"}
              onChange={handleChange}
              className="w-40 border-b border-gray-300 px-4 py-2  rounded-none focus:outline-none  focus:ring-blue-500 transition duration-200 "
              readOnly
            />
          </div>
          <div className="flex  gap-4 items-end">
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Día"
                className="w-20 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Mes"
                className="w-20 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Año"
                className="w-20 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
        {/* Título */}
        <h2 className="text-3xl font-bold text-gray-700 mb-6 mt-12 text-center">
          Registro de Producción
        </h2>

        {/* Cabecera */}
        <div className="grid grid-cols-4 gap-4 mb-6 ">
          <div className="grid grid-cols-3 gap-2 col-span-3  ">
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                SKU
              </label>
              <input
                type="text"
                name="sku"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-600 font-medium mb-1">
                Descripción
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div className="w-40">
              <label className="block text-gray-600 font-medium mb-1">
                Línea
              </label>
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-fit px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              >
                <option value="">-- Elige --</option>
                {data.Helados.Lineas.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Orden
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Lote
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>

            <div>
              <div className="w-full">
                <label className="block text-gray-700 font-semibold mb-2">
                  Turno
                </label>
                <div className="relative">
                  <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className="w-full appearance-none bg-white px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  >
                    <option value="">-- Elige --</option>
                    {data.Helados.turnos.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {/* Ícono de flecha */}
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-2">
              <div className="w-full">
                <label className="block text-gray-700 font-semibold mb-2">
                  Líder
                </label>
                <div className="relative">
                  <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className="w-full appearance-none bg-white px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  >
                    <option value="">-- Elige --</option>
                    {data.Helados.lider.map((option, index) => (
                      <option key={index} value={option.Nombre}>
                        {option.Nombre}
                      </option>
                    ))}
                  </select>
                  {/* Ícono de flecha */}
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid row-span-2 mt-6">
            <div>
              <input
                type="text"
                name=""
                readOnly
                value={"Vel. Nominal"}
                className="w-full px-4 py-2 border border-gray-400 bg-gray-100 focus:outline-none  transition duration-200 text-center "
              />

              <input
                type="text"
                name="linea"
                readOnly
                value={"120910324723"}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-400  focus:outline-none  transition duration-200 outline-none text-xl text-center text-neutral-500"
              />
            </div>
          </div>
        </div>

        {/* Cantidades */}
        <div className="flex gap-4 mb-6 h-full ">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between gap-3">
              <label className="block text-gray-600 font-medium mb-1 ">
                Cant. Teórica
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="max-w-40 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div className="flex justify-between gap-3">
              <label className="block text-gray-600 font-medium mb-1">
                Cant. Entregada
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="max-w-40 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div className="flex justify-between gap-3">
              <label className="block text-gray-600 font-medium mb-1">
                Hrs Teórica
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="max-w-40 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 "
              />
            </div>
            <div className="flex justify-between gap-3">
              <label className="block text-gray-600 font-medium mb-1">
                Hrs Producción
              </label>
              <input
                type="text"
                name="linea"
                onChange={handleChange}
                className="max-w-40 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 "
              />
            </div>
          </div>
          <div className="flex flex-col  rounded-lg h-full ">
            <div className="  px-5 py-1  rounded-tl-lg rounded-tr-lg h-fit bg-gray-100 border border-gray-300   ">
                <p className="text-xl text-gray-600">Utilización de Línea(UL):</p>
                
            </div>
            <div className="flex flex-1 items-center justify-center gap-1 border  border-gray-300 rounded-br-lg rounded-bl-lg  ">
                <NumberFlow  className="text-4xl" value={124} /><p className="text-2xl text-gray-600 "> %</p>
            </div>
          </div>
        </div>



        {/* Tabla Paros */}
       <div className="overflow-x-auto mb-6">
  <table className="w-full text-sm border border-gray-300 rounded-lg shadow">
    <thead>
      <tr className="bg-gray-100 text-gray-700">
        {[
          "Paros(Hrs)",
          "Operacionales",
          "Mecánicos",
          "Ajenos",
          "Limpieza",
          "Alimentación",
        ].map((header, idx) => (
          <th key={idx} className="border px-3 py-2">{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {[
        "Freezer",
        "T. Enfriamiento",
        "Etiquetadora",
        "Selladora",
        "Codificador",
        "Equipo CO2",
        "Envolvedora",
        "Rayos X",
        "Otros",
      ].map((item, idx) => (
        <tr key={idx} className="hover:bg-gray-50">
          <td className="border px-3 py-2 font-semibold">{item}</td>
          {[...Array(5)].map((_, i) => (
            <td key={i} className="border text-center "  onClick={() => setShowModal(true)}>
      

      {selectedTime && (
        <p className="mt-4 text-lg"> {selectedTime} </p>
      )}


            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>

</div>

<Tiempos_muertos></Tiempos_muertos>

        {/* Aviso y Observaciones */}
        <div className="mb-6">
          <label className="block font-semibold text-gray-700 mb-2">
            Aviso de Avería:
          </label>
          <textarea className="w-full h-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none p-1"></textarea>
        </div>
        <div className="mb-6">
          <label className="block font-semibold text-gray-700 mb-2">
            Observaciones:
          </label>
          <textarea className="w-full h-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none p-1"></textarea>
        </div>

        {/* Checkbox */}
        <div className="flex items-center mb-6">
          <input type="checkbox" className="mr-2 focus:outline-none" />
          <span className="text-gray-600">
            Yo, __________________ garantizo que la información ingresada es
            fidedigna.
          </span>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-200 shadow"
        >
          Guardar
        </button>
      </form>

   <TimePickerModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={(time) => setSelectedTime(time)}
      />


    </div>
  );
}
