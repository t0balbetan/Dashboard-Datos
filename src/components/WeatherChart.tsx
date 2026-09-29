import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useWeather } from "../hooks/useWeather";

interface Props {
  lat: number;
  lon: number;
  ciudad: string;
  dias: number;
}

export default function WeatherChart({ lat, lon, ciudad, dias }: Props) {
  const { data, loading, error } = useWeather(lat, lon, dias);

  if (loading) return <p>Cargando datos del clima...</p>;
  if (error) return <p>No se pudieron cargar los datos: {error}</p>;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2>Temperaturas en {ciudad} (últimos {dias} días)</h2>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="fecha" />
          <YAxis unit="°C" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="tempMax" name="Máxima" stroke="#e5484d" />
          <Line type="monotone" dataKey="tempMin" name="Mínima" stroke="#3e63dd" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}