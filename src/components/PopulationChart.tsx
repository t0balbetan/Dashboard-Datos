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
import Card from "./Card";

type Orden = "poblacion" | "norte-sur";

export default function PopulationChart() {
  const [orden, setOrden] = useState<Orden>("poblacion");

  const datos = useMemo(() => {
    if (orden === "norte-sur") return POBLACION_REGIONES;
    return [...POBLACION_REGIONES].sort((a, b) => b.poblacion - a.poblacion);
  }, [orden]);

  const formatear = (n: number) => n.toLocaleString("es-CL");

  return (
    <Card
      titulo="Población por región (Censo 2017)"
      acciones={
        <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)}>
          <option value="poblacion">Mayor a menor</option>
          <option value="norte-sur">Norte a sur</option>
        </select>
      }
    >
      <div className="chart-box">
        <ResponsiveContainer>
          <BarChart data={datos} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" tickFormatter={formatear} tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="region" width={120} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v: number) => [formatear(v), "Habitantes"]} />
            <Bar dataKey="poblacion" fill="#3e63dd" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}