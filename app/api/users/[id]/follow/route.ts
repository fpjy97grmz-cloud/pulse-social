import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const followingId = BigInt(params.id);
  const followerId = BigInt(1);

  await prisma.follow.create({
    data: { followerId, followingId },
  });

  await prisma.user.update({
    where: { id: followingId },
    data: { followerCount: { increment: 1 } },
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const followingId = BigInt(params.id);
  const followerId = BigInt(1);

  await prisma.follow.delete({
    where: { followerId_followingId: { followerId, followingId } },
  });

  await prisma.user.update({
    where: { id: followingId },
    data: { followerCount: { decrement: 1 } },
  });

  return NextResponse.json({ success: true });
}
