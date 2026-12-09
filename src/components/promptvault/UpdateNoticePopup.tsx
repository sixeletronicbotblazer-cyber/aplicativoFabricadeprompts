"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, X } from "lucide-react";

/* ──────────────────────────────────────────────────────────────
   Aviso rápido de atualização ("pop pequeno e rápido").

   - Aparece uma vez por sessão, alguns segundos após entrar na
     galeria, e SOME SOZINHO em ~9 segundos (ou no X).
   - Depois da data ele se desativa sozinho — nunca fica um aviso
     desatualizado rodando pela aplicação.
   ────────────────────────────────────────────────────────────── */

/** Data do aviso (edite aqui para o próximo aviso). */
const AVISO_DATA_LONG = "sexta-feira, 11 de dezembro";
/** Depois desta data/hora o aviso para de aparecer sozinho. */
const AVISO_EXPIRA_EM = new Date("2026-12-12T00:00:00-06:00").getTime();
/** Marca "já vi nesta sessão" (não repete a cada recarregar). */
const STORAGE_KEY = "fabrica-aviso-atualizacao-2026-12-11";

const AUTO_CLOSE_MS = 9000;
const SHOW_DELAY_MS = 1400;

export function UpdateNoticePopup() {
  const [visible, setVisible] = useState(false);

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignora — só não persiste */
    }
    setVisible(false);
  };

  useEffect(() => {
    // Já visto nesta sessão OU aviso já vencido → nem aparece
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* storage indisponível — mostra do mesmo jeito */
    }
    if (Date.now() > AVISO_EXPIRA_EM) return;

    const show = window.setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(show);
  }, []);

  /* Fecha sozinho rápido — é um pop pequeno e rápido */
  useEffect(() => {
    if (!visible) return;
    const close = window.setTimeout(() => dismiss(), AUTO_CLOSE_MS);
    return () => window.clearTimeout(close);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed z-[60] bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[350px]"
        >
          <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl border border-amber-400/40 bg-surface-sidebar/95 p-3.5 shadow-xl shadow-black/40 backdrop-blur-xl">
            {/* filete superior âmbar — destaque rápido, sem poluir */}
            <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300" />

            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md shadow-amber-500/25">
              <CalendarDays className="h-4 w-4" />
            </div>

            <div className="min-w-0 flex-1 pr-9">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-amber-300/90">
                Atualização marcada
              </p>
              <p className="mt-0.5 text-[13px] font-bold text-foreground">
                {AVISO_DATA_LONG}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-muted-foreground/85">
                Novos prompts chegam no acervo na sexta.{" "}
                <span className="font-semibold text-foreground/90">
                  Volte para conferir as novidades!
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Fechar aviso"
              className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-md text-muted-foreground/60 transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
