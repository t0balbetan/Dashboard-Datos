export interface RegionPoblacion {
  region: string;
  poblacion: number;
}

// Fuente: INE, Censo 2017
export const POBLACION_REGIONES: RegionPoblacion[] = [
  { region: "Arica y Parinacota", poblacion: 226068 },
  { region: "Tarapacá", poblacion: 330558 },
  { region: "Antofagasta", poblacion: 607534 },
  { region: "Atacama", poblacion: 286168 },
  { region: "Coquimbo", poblacion: 757586 },
  { region: "Valparaíso", poblacion: 1815902 },
  { region: "Metropolitana", poblacion: 7112808 },
  { region: "O'Higgins", poblacion: 914555 },
  { region: "Maule", poblacion: 1044950 },
  { region: "Ñuble", poblacion: 480609 },
  { region: "Biobío", poblacion: 1556805 },
  { region: "La Araucanía", poblacion: 957224 },
  { region: "Los Ríos", poblacion: 384837 },
  { region: "Los Lagos", poblacion: 828708 },
  { region: "Aysén", poblacion: 103158 },
  { region: "Magallanes", poblacion: 166533 },
];