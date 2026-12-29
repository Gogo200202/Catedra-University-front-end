import { isRouteErrorResponse, useRouteError } from "react-router";

/** Router-level fallback so a page crash does not leave a blank screen. */
export function RouteError() {
  const error = useRouteError();

  const status = isRouteErrorResponse(error) ? error.status : 500;
  const detail = isRouteErrorResponse(error)
    ? String(error.data ?? error.statusText ?? "Unexpected error")
    : error instanceof Error
      ? error.message
      : "Unexpected error";

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 16px", textAlign: "center" }}>
      <h1 style={{ color: "#0d3b66", fontSize: 32, marginBottom: 12 }}>
        {status === 404 ? "Page not found" : "Something went wrong"}
      </h1>
      <p style={{ color: "#555", marginBottom: 24 }}>{detail}</p>
      <a
        href="/"
        style={{
          display: "inline-block",
          padding: "10px 18px",
          borderRadius: 6,
          background: "#0d3b66",
          color: "#fff",
          textDecoration: "none",
          fontWeight: 700,
        }}
      >
        Back to home
      </a>
    </div>
  );
}
