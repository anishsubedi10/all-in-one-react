import type { JSX } from "react";
import AxiosComponent from "./components/Axios";
import FetchComponent from "./components/Fetch";
import KyComponent from "./components/Ky";
import SuperAgentComponent from "./components/SuperAgent";

export default function Api(): JSX.Element {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>API Library Playground</h1>
        <p style={styles.subtitle}>fetch · axios · ky · superagent</p>
      </div>

      <div style={styles.grid}>
        <FetchComponent />
        <AxiosComponent />
        <KyComponent />
        <SuperAgentComponent />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0a0a0f",
    padding: "32px 20px",
    fontFamily: "'JetBrains Mono', monospace",
  },
  header: {
    textAlign: "center",
    marginBottom: 36,
  },
  title: {
    fontFamily: "sans-serif",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#e8e8f0",
    margin: 0,
    letterSpacing: "-0.03em",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b6b88",
    marginTop: 6,
    letterSpacing: "0.05em",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 20,
    maxWidth: 1400,
    margin: "0 auto",
  },
};