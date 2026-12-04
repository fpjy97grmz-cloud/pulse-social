import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { content, mediaUrls = [] } = await req.json();
  const userId = BigInt(1);

  const post = await prisma.post.create({
    data: {
      userId,
      content,
      mediaUrls,
    },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { postCount: { increment: 1 } },
  });

  return NextResponse.json(post);
}
