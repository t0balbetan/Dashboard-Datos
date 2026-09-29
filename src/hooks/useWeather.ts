import { useEffect, useState } from "react";
import type { WeatherPoint } from "../types";

export function useWeather(lat: number, lon: number, dias = 14) {
  const [data, setData] = useState<WeatherPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lon}` +
      `&daily=temperature_2m_max,temperature_2m_min` +
      `&past_days=${dias}&forecast_days=1&timezone=auto`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const puntos: WeatherPoint[] = json.daily.time.map(
          (fecha: string, i: number) => ({
            fecha,
            tempMax: json.daily.temperature_2m_max[i],
            tempMin: json.daily.temperature_2m_min[i],
          })
        );
        setData(puntos);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [lat, lon, dias, intento]);

  const reintentar = () => setIntento((i) => i + 1);

  return { data, loading, error, reintentar };
}