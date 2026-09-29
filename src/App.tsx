import WeatherChart from "./components/WeatherChart";

export default function App() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>Dashboard de datos</h1>
      <WeatherChart lat={-37.47} lon={-72.35} ciudad="Los Ángeles, Chile" />
    </main>
  );
}