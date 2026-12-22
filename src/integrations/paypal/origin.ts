export function appOrigin(request: Request): string {
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (forwardedHost) {
    const isLocal =
      forwardedHost.startsWith("localhost") ||
      forwardedHost.startsWith("127.0.0.1");
    const proto = forwardedProto || (isLocal ? "http" : "https");
    return `${proto}://${forwardedHost}`.replace(/\/$/, "");
  }

  return new URL(request.url).origin;
}
