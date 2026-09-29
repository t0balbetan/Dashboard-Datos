interface Props {
  titulo: string;
  valor: string;
  detalle?: string;
}

export default function KpiCard({ titulo, valor, detalle }: Props) {
  return (
    <div className="card">
      <div className="kpi-titulo">{titulo}</div>
      <div className="kpi-valor">{valor}</div>
      {detalle && <div className="kpi-detalle">{detalle}</div>}
    </div>
  );
}