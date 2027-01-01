import Head from "next/head";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeContent: "center", gap: 16, padding: 24, boxSizing: "border-box", background: "#c5ccc8", color: "#1b2528", font: "600 20px/1.4 system-ui, sans-serif" }}>
      <Head>
        <title>Page not found</title>
        <meta name="robots" content="noindex" />
        <style>{"body{margin:0}"}</style>
      </Head>
      <h1 style={{ margin: 0, fontSize: 32 }}>This page isn’t here.</h1>
      <a href="/" style={{ color: "inherit" }}>A red light cannot stop a train</a>
    </main>
  );
}
