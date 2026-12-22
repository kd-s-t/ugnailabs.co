export async function loadYumisPlayers() {
  const url = process.env.YUMIS_PLAYERS_URL?.trim();
  if (!url) {
    throw new Error("Missing YUMIS_PLAYERS_URL");
  }

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Yumi player count request failed");
  }

  const body = (await response.json()) as { players?: unknown };
  if (typeof body.players !== "number" || !Number.isFinite(body.players)) {
    throw new Error("Yumi player count is invalid");
  }

  return body.players;
}
