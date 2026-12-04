import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE() {
  const userId = BigInt(1);

  await prisma.user.update({
    where: { id: userId },
    data: { deletedAt: new Date(), email: `deleted_${userId}@deleted.local` },
  });

  await prisma.post.updateMany({
    where: { userId },
    data: { deletedAt: new Date() },
  });

  return NextResponse.json({ success: true });
}
