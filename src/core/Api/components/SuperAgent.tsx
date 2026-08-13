import { useState } from "react";
import request, { Response } from "superagent";

// npm install superagent
// npm install -D @types/superagent

// Types
interface Post {
  id?: number;
  title: string;
  body: string;
  userId: number;
}

interface DeleteResponse {
  message: string;
  status: number;
}

type ApiResponse = Post | DeleteResponse | null;
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | null;

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

const NEW_POST: Post = {
  title: "New Post",
  body: "Hello from superagent!",
  userId: 1,
};

export default function SuperAgentComponent() {
  const [response, setResponse] = useState<ApiResponse>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState<HttpMethod>(null);

  const reset = (): void => {
    setError(null);
    setResponse(null);
  };

  const handleGet = async (): Promise<void> => {
    reset(); setLoading(true); setMethod("GET");
    try {
      // superagent uses chainable syntax — data is in res.body typed via generic
      const res: Response = await request.get(`${BASE_URL}/1`);
      setResponse(res.body as Post);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async (): Promise<void> => {
    reset(); setLoading(true); setMethod("POST");
    try {
      // .set() adds headers · .send() passes the body
      const res: Response = await request
        .post(BASE_URL)
        .set("Content-Type", "application/json")
        .send(NEW_POST);
      setResponse(res.body as Post);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePut = async (): Promise<void> => {
    reset(); setLoading(true); setMethod("PUT");
    try {
      const res: Response = await request
        .put(`${BASE_URL}/1`)
        .set("Content-Type", "application/json")
        .send({ ...NEW_POST, title: "Updated Post", body: "Updated via superagent!" });
      setResponse(res.body as Post);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (): Promise<void> => {
    reset(); setLoading(true); setMethod("DELETE");
    try {
      const res: Response = await request.delete(`${BASE_URL}/1`);
      const data: DeleteResponse = { message: "Post deleted successfully", status: res.status };
      setResponse(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <div style={{ ...styles.header, borderColor: "#e06090" }}>
        <span style={{ ...styles.dot, background: "#e06090" }} />
        <div>
          <h2 style={{ ...styles.title, color: "#e06090" }}>superagent</h2>
          <p style={styles.subtitle}>npm install superagent · ~20kb</p>
        </div>
        <span style={{ ...styles.badge, background: "#e0609020", color: "#e06090", border: "1px solid #e0609040" }}>chainable</span>
      </div>

      <div style={styles.buttons}>
        <button style={{ ...styles.btn, ...styles.get }} onClick={handleGet} disabled={loading}>GET</button>
        <button style={{ ...styles.btn, ...styles.post }} onClick={handlePost} disabled={loading}>POST</button>
        <button style={{ ...styles.btn, ...styles.put }} onClick={handlePut} disabled={loading}>PUT</button>
        <button style={{ ...styles.btn, ...styles.delete }} onClick={handleDelete} disabled={loading}>DELETE</button>
      </div>

      <div style={styles.response}>
        <div style={styles.responseHeader}>
          <span style={styles.responseLabel}>Response {method && `· ${method}`}</span>
          {loading && <span style={styles.loading}>loading...</span>}
          {response && !loading && <span style={{ ...styles.pill, ...styles.pillOk }}>200 OK</span>}
          {error && !loading && <span style={{ ...styles.pill, ...styles.pillErr }}>ERROR</span>}
        </div>
        <pre style={styles.pre}>
          {loading ? "Fetching..." : error ?? (response ? JSON.stringify(response, null, 2) : "Click a button to call the API")}
        </pre>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: { background: "#111118", border: "1px solid #2a2a38", borderRadius: 14, overflow: "hidden", fontFamily: "'JetBrains Mono', monospace" },
  header: { padding: "16px 20px", borderBottom: "1px solid #2a2a38", display: "flex", alignItems: "center", gap: 12 },
  dot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  title: { fontFamily: "sans-serif", fontSize: 15, fontWeight: 700, margin: 0 },
  subtitle: { fontSize: 11, color: "#6b6b88", margin: 0 },
  badge: { marginLeft: "auto", fontSize: 10, padding: "3px 8px", borderRadius: 20, fontWeight: 600 },
  buttons: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "14px 16px" },
  btn: { padding: "9px 12px", borderRadius: 7, border: "1px solid transparent", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.04em", background: "#1a1a24", color: "#e8e8f0" },
  get: { borderColor: "#22c55e44", color: "#22c55e" },
  post: { borderColor: "#3b82f644", color: "#3b82f6" },
  put: { borderColor: "#f59e0b44", color: "#f59e0b" },
  delete: { borderColor: "#ef444444", color: "#ef4444" },
  response: { margin: "0 16px 16px", background: "#0d0d14", border: "1px solid #2a2a38", borderRadius: 8, overflow: "hidden" },
  responseHeader: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderBottom: "1px solid #2a2a38" },
  responseLabel: { fontSize: 10, color: "#6b6b88", letterSpacing: "0.07em", textTransform: "uppercase", flex: 1 },
  loading: { fontSize: 10, color: "#6b6b88", fontStyle: "italic" },
  pill: { fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 600 },
  pillOk: { background: "#22c55e20", color: "#22c55e" },
  pillErr: { background: "#ef444420", color: "#ef4444" },
  pre: { padding: "12px", fontSize: 11, lineHeight: 1.7, color: "#a0a0c0", whiteSpace: "pre-wrap", wordBreak: "break-all", margin: 0, maxHeight: 200, overflowY: "auto" },
};