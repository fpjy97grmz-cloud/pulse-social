import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { email, username, password, birthDate, acceptTerms, acceptPrivacy } = await req.json();

  if (!acceptTerms || !acceptPrivacy) {
    return NextResponse.json({ message: "Şartları kabul etmelisiniz" }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      passwordHash,
      birthDate: birthDate ? new Date(birthDate) : null,
      termsAcceptedAt: new Date(),
      privacyAcceptedAt: new Date(),
    },
  });

  return NextResponse.json({ success: true, userId: user.id.toString() });
}
