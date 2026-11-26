import { NextResponse } from "next/server";
import { getDemoKitBySlug } from "@/lib/demo-kit";
import { prisma } from "@/lib/prisma";
import { getOptionalUser } from "@/lib/supabase/server";

export type KitMutationAuthResult =
  | { kind: "demo" }
  | { kind: "authorized"; kitId: string }
  | { kind: "error"; response: NextResponse };

export async function authorizeKitMutation(
  slug: string
): Promise<KitMutationAuthResult> {
  if (getDemoKitBySlug(slug)) {
    return { kind: "demo" };
  }

  if (!process.env.DATABASE_URL) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      ),
    };
  }

  const kit = await prisma.kit.findUnique({
    where: { slug },
    select: { id: true, userId: true },
  });

  if (!kit) {
    return {
      kind: "error",
      response: NextResponse.json({ error: "Kit not found." }, { status: 404 }),
    };
  }

  if (kit.userId !== null) {
    const user = await getOptionalUser();
    if (!user) {
      return {
        kind: "error",
        response: NextResponse.json(
          { error: "Authentication required to update this kit." },
          { status: 401 }
        ),
      };
    }

    if (kit.userId !== user.id) {
      return {
        kind: "error",
        response: NextResponse.json(
          { error: "You do not have permission to update this kit." },
          { status: 403 }
        ),
      };
    }
  }

  return { kind: "authorized", kitId: kit.id };
}

export type KitOwnerAuthResult =
  | { kind: "authorized"; kitId: string; userId: string }
  | { kind: "error"; response: NextResponse };

/**
 * Strict owner check for lifecycle actions (rename, visibility, delete).
 * Unlike `authorizeKitMutation`, unclaimed guest kits and demo kits are NOT
 * editable here: only the signed-in owner passes.
 */
export async function authorizeKitOwner(
  slug: string
): Promise<KitOwnerAuthResult> {
  if (getDemoKitBySlug(slug)) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Demo kits cannot be modified." },
        { status: 403 }
      ),
    };
  }

  if (!process.env.DATABASE_URL) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      ),
    };
  }

  const user = await getOptionalUser();
  if (!user) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const kit = await prisma.kit.findUnique({
    where: { slug },
    select: { id: true, userId: true },
  });

  if (!kit) {
    return {
      kind: "error",
      response: NextResponse.json({ error: "Kit not found." }, { status: 404 }),
    };
  }

  if (kit.userId !== user.id) {
    return {
      kind: "error",
      response: NextResponse.json(
        { error: "You do not have permission to modify this kit." },
        { status: 403 }
      ),
    };
  }

  return { kind: "authorized", kitId: kit.id, userId: user.id };
}

export function isPrismaRecordNotFound(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2025"
  );
}
