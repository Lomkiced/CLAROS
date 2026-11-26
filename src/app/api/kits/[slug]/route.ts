import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { authorizeKitOwner, isPrismaRecordNotFound } from "@/lib/kit-auth";
import { prisma } from "@/lib/prisma";

const KitPatchSchema = z
  .object({
    isPublic: z.boolean().optional(),
    title: z.string().trim().min(1).max(200).optional(),
  })
  .refine((value) => value.isPublic !== undefined || value.title !== undefined, {
    message: "Provide isPublic and/or title.",
  });

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = KitPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid kit update payload." },
      { status: 400 }
    );
  }

  const { slug } = await context.params;
  const auth = await authorizeKitOwner(slug);
  if (auth.kind === "error") {
    return auth.response;
  }

  const { isPublic, title } = parsed.data;

  try {
    const kit = await prisma.kit.update({
      where: { id: auth.kitId },
      data: {
        ...(isPublic !== undefined ? { isPublic } : {}),
        ...(title !== undefined ? { title } : {}),
      },
      select: { id: true, slug: true, title: true, isPublic: true },
    });

    return NextResponse.json({ kit }, { status: 200 });
  } catch (error) {
    if (isPrismaRecordNotFound(error)) {
      return NextResponse.json({ error: "Kit not found." }, { status: 404 });
    }
    console.error("[PATCH /api/kits/[slug]] Error:", error);
    return NextResponse.json(
      { error: "Failed to update kit." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const auth = await authorizeKitOwner(slug);
  if (auth.kind === "error") {
    return auth.response;
  }

  try {
    await prisma.$transaction([
      prisma.actionItem.deleteMany({ where: { kitId: auth.kitId } }),
      prisma.flashcard.deleteMany({ where: { kitId: auth.kitId } }),
      prisma.quizQuestion.deleteMany({ where: { kitId: auth.kitId } }),
      prisma.kit.delete({ where: { id: auth.kitId } }),
    ]);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    if (isPrismaRecordNotFound(error)) {
      return NextResponse.json({ error: "Kit not found." }, { status: 404 });
    }
    console.error("[DELETE /api/kits/[slug]] Error:", error);
    return NextResponse.json(
      { error: "Failed to delete kit." },
      { status: 500 }
    );
  }
}
