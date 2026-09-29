import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { POBLACION_REGIONES } from "../data/poblacionRegiones";

type Orden = "poblacion" | "norte-sur";

export default function PopulationChart() {
  const [orden, setOrden] = useState<Orden>("poblacion");

  const datos = useMemo(() => {
    if (orden === "norte-sur") return POBLACION_REGIONES;
    return [...POBLACION_REGIONES].sort((a, b) => b.poblacion - a.poblacion);
  }, [orden]);

  const formatear = (n: number) => n.toLocaleString("es-CL");

  return (
    <section style={{ marginTop: 48 }}>
      <h2>Población por región (Censo 2017)</h2>

      <label>
        Ordenar por:{" "}
        <select
          value={orden}
          onChange={(e) => setOrden(e.target.value as Orden)}
        >
          <option value="poblacion">Población (mayor a menor)</option>
          <option value="norte-sur">Geográfico (norte a sur)</option>
        </select>
      </label>

      <div style={{ width: "100%", height: 520, marginTop: 16 }}>
        <ResponsiveContainer>
          <BarChart data={datos} layout="vertical" margin={{ left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" tickFormatter={formatear} />
            <YAxis type="category" dataKey="region" width={140} />
            <Tooltip formatter={(v: number) => [formatear(v), "Habitantes"]} />
            <Bar dataKey="poblacion" fill="#3e63dd" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}