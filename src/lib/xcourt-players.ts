export async function loadXCourtPlayers() {
  const url = process.env.XCOURT_PLAYERS_URL?.trim();
  if (!url) {
    throw new Error("Missing XCOURT_PLAYERS_URL");
  }

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("X Court player count request failed");
  }

  const body = (await response.json()) as { players?: unknown };
  if (typeof body.players !== "number" || !Number.isFinite(body.players)) {
    throw new Error("X Court player count is invalid");
  }

  return body.players;
}
