export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeContent: "center", gap: 16, padding: 24, boxSizing: "border-box" }}>
      <h1 style={{ margin: 0, fontSize: 32 }}>This page isn’t here.</h1>
      <a href="/" style={{ color: "inherit" }}>A red light cannot stop a train</a>
    </main>
  );
}
