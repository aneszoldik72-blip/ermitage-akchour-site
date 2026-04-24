"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <main
          style={{
            display: "flex",
            minHeight: "100vh",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#f5f1e8",
            color: "#1f2a24",
            textAlign: "center",
            padding: "24px",
          }}
        >
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            Something went wrong
          </h1>
          <button
            onClick={() => reset()}
            style={{
              marginTop: "1rem",
              padding: "0.75rem 1.5rem",
              border: "1px solid #1f2a24",
              borderRadius: "9999px",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
