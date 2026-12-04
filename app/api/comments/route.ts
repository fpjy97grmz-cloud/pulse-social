import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { postId, content } = await req.json();
  const userId = BigInt(1);

  const comment = await prisma.comment.create({
    data: { postId: BigInt(postId), userId, content },
  });

  await prisma.post.update({
    where: { id: BigInt(postId) },
    data: { replyCount: { increment: 1 } },
  });

  return NextResponse.json(comment);
}
