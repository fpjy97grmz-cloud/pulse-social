import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const postId = BigInt(params.id);
  const userId = BigInt(1);

  try {
    await prisma.like.create({ data: { userId, postId } });
    await prisma.post.update({
      where: { id: postId },
      data: { likeCount: { increment: 1 } },
    });
    return NextResponse.json({ liked: true });
  } catch {
    await prisma.like.delete({ where: { userId_postId: { userId, postId } } });
    await prisma.post.update({
      where: { id: postId },
      data: { likeCount: { decrement: 1 } },
    });
    return NextResponse.json({ liked: false });
  }
}
