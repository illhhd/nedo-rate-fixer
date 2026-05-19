import Link from "next/link";

export function Nav() {
  return (
    <nav className="border-b border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-6">
        <Link href="/" className="text-sm font-semibold tracking-tight text-stone-900 hover:text-stone-600">
          NEDO Rate Fixer
        </Link>
        <div className="flex items-center gap-4 text-sm text-stone-600">
          <Link href="/" className="hover:text-stone-900">
            体制シミュレーター
          </Link>
          <Link href="/fix" className="hover:text-stone-900">
            明細修正
          </Link>
        </div>
      </div>
    </nav>
  );
}
