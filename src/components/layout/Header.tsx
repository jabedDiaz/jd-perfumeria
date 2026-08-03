import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";

export function Header() {
  return (
    <header className="border-b border-muted/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-heading text-2xl tracking-wide text-text">
          JD <span className="text-primary">Perfumería</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-secondary">
          <CartButton />
        </nav>
      </div>
    </header>
  );
}
