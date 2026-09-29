export interface Ciudad {
  nombre: string;
  lat: number;
  lon: number;
}

export const CIUDADES: Ciudad[] = [
  { nombre: "Los Ángeles", lat: -37.47, lon: -72.35 },
  { nombre: "Santiago", lat: -33.45, lon: -70.67 },
  { nombre: "Valparaíso", lat: -33.05, lon: -71.62 },
  { nombre: "Concepción", lat: -36.83, lon: -73.05 },
  { nombre: "Puerto Montt", lat: -41.47, lon: -72.94 },
  { nombre: "Antofagasta", lat: -23.65, lon: -70.4 },
];