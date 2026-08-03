"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton({ email }: { email: string }) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-4 text-sm text-secondary">
      <span>{email}</span>
      <button
        type="button"
        onClick={handleLogout}
        className="transition-colors hover:text-primary"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
