export const metadata = { title: "Page not found", robots: { index: false } };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#c5ccc8", color: "#1b2528", font: "600 20px/1.4 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
