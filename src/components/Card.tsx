import type { ReactNode } from "react";

interface Props {
  titulo: string;
  acciones?: ReactNode;
  children: ReactNode;
}

export default function Card({ titulo, acciones, children }: Props) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>{titulo}</h2>
        {acciones}
      </div>
      {children}
    </section>
  );
}