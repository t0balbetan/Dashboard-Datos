import { useEffect, useState } from "react";

type Tema = "light" | "dark";

function temaInicial(): Tema {
  try {
    const guardado = localStorage.getItem("tema");
    if (guardado === "light" || guardado === "dark") return guardado;
  } catch {
    /* sin acceso a localStorage */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function useTheme() {
  const [tema, setTema] = useState<Tema>(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    try {
      localStorage.setItem("tema", tema);
    } catch {
      /* sin acceso a localStorage */
    }
  }, [tema]);

  const alternar = () => setTema((t) => (t === "dark" ? "light" : "dark"));

  return { tema, alternar };
}