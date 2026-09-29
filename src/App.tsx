import { useMemo, useState } from "react";
import WeatherChart from "./components/WeatherChart";
import PopulationChart from "./components/PopulationChart";
import KpiCard from "./components/KpiCard";
import { CIUDADES } from "./data/ciudades";
import { POBLACION_REGIONES } from "./data/poblacionRegiones";
import { useWeather } from "./hooks/useWeather";
import { useTheme } from "./hooks/useTheme";

const RANGOS = [7, 14, 30, 60];

const TOTAL_POBLACION = POBLACION_REGIONES.reduce((s, r) => s + r.poblacion, 0);
const REGION_TOP = POBLACION_REGIONES.reduce((a, b) =>
  b.poblacion > a.poblacion ? b : a,
);

const formatearFecha = (fecha: string) =>
  new Date(fecha + "T00:00:00").toLocaleDateString("es-CL", {
    day: "numeric",
    month: "short",
  });

export default function App() {
  const [ciudadNombre, setCiudadNombre] = useState(CIUDADES[0].nombre);
  const [dias, setDias] = useState(14);

  const ciudad = CIUDADES.find((c) => c.nombre === ciudadNombre)!;
  const { tema, alternar } = useTheme();
  const { data, loading, error, reintentar } = useWeather(ciudad.lat, ciudad.lon, dias);

  const kpis = useMemo(() => {
    if (data.length === 0) return null;
    const hoy = data[data.length - 1];
    const promedio = data.reduce((s, p) => s + p.tempMax, 0) / data.length;
    const masCaluroso = data.reduce((a, b) => (b.tempMax > a.tempMax ? b : a));
    return { hoy, promedio, masCaluroso };
  }, [data]);

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Dashboard de datos</h1>
        <div className="filters">
          <label>
            Ciudad:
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
          <button className="theme-toggle" onClick={alternar}>
            {tema === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
          <label>
            Rango:
            <select
              value={dias}
              onChange={(e) => setDias(Number(e.target.value))}
            >
              {RANGOS.map((r) => (
                <option key={r} value={r}>
                  Últimos {r} días
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="kpis">
        <KpiCard
          titulo="Máxima de hoy"
          valor={kpis ? `${kpis.hoy.tempMax.toFixed(1)} °C` : "—"}
          detalle={ciudad.nombre}
        />
        <KpiCard
          titulo="Promedio de máximas"
          valor={kpis ? `${kpis.promedio.toFixed(1)} °C` : "—"}
          detalle={`Últimos ${dias} días`}
        />
        <KpiCard
          titulo="Día más caluroso"
          valor={kpis ? `${kpis.masCaluroso.tempMax.toFixed(1)} °C` : "—"}
          detalle={kpis ? formatearFecha(kpis.masCaluroso.fecha) : undefined}
        />
        <KpiCard
          titulo="Región más poblada"
          valor={REGION_TOP.region}
          detalle={`${((REGION_TOP.poblacion / TOTAL_POBLACION) * 100).toFixed(1)}% del país`}
        />
      </div>

      <div className="charts">
        <WeatherChart
          data={data}
          loading={loading}
          error={error}
          ciudad={ciudad.nombre}
          dias={dias}
          onRetry={reintentar}
        />
        <PopulationChart />
      </div>
    </div>
  );
}
