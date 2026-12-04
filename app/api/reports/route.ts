import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { postId, reason, details } = await req.json();

  await prisma.report.create({
    data: {
      reporterId: BigInt(1),
      postId: BigInt(postId),
      reason,
      details,
    },
  });

  return NextResponse.json({ success: true });
}
