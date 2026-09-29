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
import type { WeatherPoint } from "../types";
import Card from "./Card";

interface Props {
  data: WeatherPoint[];
  loading: boolean;
  error: string | null;
  ciudad: string;
  dias: number;
  onRetry: () => void;
}

export default function WeatherChart({
  data,
  loading,
  error,
  ciudad,
  dias,
  onRetry,
}: Props) {
  return (
    <Card titulo={`Temperaturas en ${ciudad} (últimos ${dias} días)`}>
      {loading && <div className="skeleton chart-box" />}

      {error && (
        <div className="error-box">
          <span>No se pudieron cargar los datos: {error}</span>
          <button className="theme-toggle" onClick={onRetry}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="chart-box">
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="fecha" tick={{ fontSize: 12 }} />
              <YAxis unit="°C" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="tempMax" name="Máxima" stroke="#e5484d" dot={false} />
              <Line type="monotone" dataKey="tempMin" name="Mínima" stroke="#3e63dd" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}