"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { NebulaBackground } from "@/components/shared/NebulaBackground";
import { useAppStore } from "@/store/useAppStore";
import { DEMO_USER, hasDemoCookie } from "@/lib/demo-mode";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const storeUser = useAppStore((s) => s.user);
  const [hydrated, setHydrated] = useState(false);
  const [demo, setDemo] = useState(false);

  // En démo, on force un utilisateur administrateur fictif : l'espace admin
  // doit être visitable même si aucune session réelle n'existe.
  const user = demo ? DEMO_USER : storeUser;

  useEffect(() => {
    setDemo(hasDemoCookie());
  }, []);

  useEffect(() => {
    if (useAppStore.persist.hasHydrated()) {
      setHydrated(true);
    } else {
      const unsub = useAppStore.persist.onFinishHydration(() => setHydrated(true));
      return unsub;
    }
  }, []);

  useEffect(() => {
    if (!hydrated || demo) return;
    supabase.auth
      .getUser()
      .then(({ data: { user: sbUser } }) => {
        if (!sbUser) {
          useAppStore.getState().setUser(null);
          router.replace("/login");
        }
      })
      .catch(() => {
        // Supabase injoignable : on ne déconnecte pas brutalement.
      });
  }, [hydrated, demo, router]);

  useEffect(() => {
    if (!hydrated || demo) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!user.isAdmin) {
      router.replace("/dashboard");
    }
  }, [hydrated, demo, user, router]);

  if (!hydrated || !user || !user.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void">
        <div className="w-6 h-6 border-2 border-cyan-soft border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 flex flex-col bg-void relative">
        <NebulaBackground intensity={0.4} />
        <AdminHeader />
        <main className="relative z-10 flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
