import { useState } from "react";

export default function TablaParos() {
  const headers = [
    "Paros(Hrs)",
    "Operacionales",
    "Mecánicos",
    "Ajenos",
    "Limpieza",
    "Alimentación",
  ];

  const items = [
    "Freezer",
    "T. Enfriamiento",
    "Etiquetadora",
    "Selladora",
    "Codificador",
    "Equipo CO2",
    "Envolvedora",
    "Rayos X",
    "Otros",
  ];

  // Estado para cada fila y columna
  const [data, setData] = useState(
    items.map(() => Array(headers.length).fill(0))
  );

  // Actualizar celda
  const updateCell = (rowIdx, colIdx, value) => {
    const newData = [...data];
    newData[rowIdx][colIdx] = parseFloat(value) || 0;
    setData(newData);
  };

  // Calcular totales por columna
  const totals = headers.map((_, colIdx) =>
    data.reduce((sum, row) => sum + row[colIdx], 0)
  );

  return (
    <table className="w-full text-sm border border-gray-300 rounded-lg shadow">
      <thead>
        <tr className="bg-gray-100 text-gray-700">
          <th className="border px-3 py-2">Equipo</th>
          {headers.map((header, idx) => (
            <th key={idx} className="border px-3 py-2">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item, rowIdx) => (
          <tr key={rowIdx} className="hover:bg-gray-50">
            <td className="border px-3 py-2 font-semibold">{item}</td>
            {headers.map((_, colIdx) => (
              <td key={colIdx} className="border text-center">
                <input
                  type="number"
                  className="w-full text-center outline-none"
                  value={data[rowIdx][colIdx]}
                  onChange={(e) => updateCell(rowIdx, colIdx, e.target.value)}
                />
              </td>
            ))}
          </tr>
        ))}
        {/* Fila de totales */}
        <tr className="bg-gray-200 font-bold">
          <td className="border px-3 py-2 text-center">TOTAL</td>
          {totals.map((total, idx) => (
            <td key={idx} className="border text-center">
              {total.toFixed(2)}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}