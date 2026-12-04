import Link from "next/link";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-zinc-800 flex justify-around py-3 text-sm">
      <Link href="/" className="flex flex-col items-center">Ana</Link>
      <Link href="/explore" className="flex flex-col items-center">Keşfet</Link>
      <Link href="/compose" className="flex flex-col items-center text-blue-400 font-bold">+</Link>
      <Link href="/notifications" className="flex flex-col items-center">Bildirim</Link>
      <Link href="/profile/me" className="flex flex-col items-center">Profil</Link>
    </nav>
  );
}
