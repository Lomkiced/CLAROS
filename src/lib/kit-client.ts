/** Client-side wrappers for the kit lifecycle API. Each throws on a non-2xx response. */

async function assertOk(response: Response, fallback: string): Promise<void> {
  if (response.ok) {
    return;
  }
  let message = fallback;
  try {
    const payload = (await response.json()) as { error?: string };
    if (payload.error) {
      message = payload.error;
    }
  } catch {
    // Non-JSON error body; keep the fallback message.
  }
  throw new Error(message);
}

export async function updateKitVisibility(
  slug: string,
  isPublic: boolean
): Promise<void> {
  const response = await fetch(`/api/kits/${encodeURIComponent(slug)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isPublic }),
  });
  await assertOk(response, "Could not update visibility.");
}

export async function deleteKit(slug: string): Promise<void> {
  const response = await fetch(`/api/kits/${encodeURIComponent(slug)}`, {
    method: "DELETE",
  });
  await assertOk(response, "Could not delete the kit.");
}
