import { useState } from "react";
import WeatherChart from "./components/WeatherChart";
import { CIUDADES } from "./data/ciudades";
import PopulationChart from "./components/PopulationChart";

const RANGOS = [7, 14, 30, 60];

export default function App() {
  const [ciudadNombre, setCiudadNombre] = useState(CIUDADES[0].nombre);
  const [dias, setDias] = useState(14);

  const ciudad = CIUDADES.find((c) => c.nombre === ciudadNombre)!;

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>Dashboard de datos</h1>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <label>
          Ciudad:{" "}
          <select
            value={ciudadNombre}
            onChange={(e) => setCiudadNombre(e.target.value)}
          >
            {CIUDADES.map((c) => (
              <option key={c.nombre} value={c.nombre}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>

        <label>
          Rango:{" "}
          <select value={dias} onChange={(e) => setDias(Number(e.target.value))}>
            {RANGOS.map((r) => (
              <option key={r} value={r}>
                Últimos {r} días
              </option>
            ))}
          </select>
        </label>
      </div>

      <WeatherChart
        lat={ciudad.lat}
        lon={ciudad.lon}
        ciudad={ciudad.nombre}
        dias={dias}
      />
      <PopulationChart />
    </main>
  );
}