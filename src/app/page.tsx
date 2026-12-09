"use client";

import { useSyncExternalStore } from "react";
import { useAuthStore } from "@/lib/auth-store";
import { LoginScreen } from "@/components/promptvault/LoginScreen";
import { Gallery } from "@/components/promptvault/Gallery";
import { InstallPrompt } from "@/components/promptvault/InstallPrompt";

/** false durante o SSR/hidratação, true depois — evita mismatch de tela. */
const emptySubscribe = () => () => {};

export default function Home() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  /**
   * A autenticação vem do localStorage (somente no cliente). Renderizar
   * direto causa mismatch de hidratação (servidor: login, cliente: galeria).
   * `mounted` é false no servidor e durante a hidratação, e vira true
   * logo depois, escolhendo a tela sem mismatch.
   */
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        className="min-h-screen flex flex-col"
        aria-busy="true"
        aria-label="Carregando"
      />
    );
  }

  return (
    <>
      {isAuthenticated ? <Gallery /> : <LoginScreen />}
      {isAuthenticated && <InstallPrompt />}
    </>
  );
}
