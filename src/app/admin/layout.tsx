import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-muted/20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <p className="font-heading text-xl text-text">
            Panel <span className="text-primary">JD Perfumería</span>
          </p>
          {user && <LogoutButton email={user.email ?? ""} />}
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
