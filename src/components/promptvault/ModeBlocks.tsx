"use client";

import { ArrowRight, Play, Sparkles } from "lucide-react";
import { PROMPTS } from "@/lib/prompts";
import { NOVOS_FORMATOS_TOTAL } from "@/lib/novos-formatos";
import { cn } from "@/lib/utils";

/** Modo ativo: acervo clássico (vídeos) ou Novos formatos (manual). */
export type ModoColecao = "acervo" | "novos";

interface ModeBlocksProps {
  active: ModoColecao;
  onSelectAcervo: () => void;
  onSelectNovos: () => void;
}

/**
 * Dois blocos de modo — sempre em primeiro lugar no topo da página:
 *
 * 1. "Modos com vídeos"  → acervo clássico (151 prompts com vídeo de
 *    referência, POV em destaque, UGC, Selfie, Moda…)
 * 2. "Novos formatos"    → acervo do Manual TikTok Shop (30 prompts
 *    FC/FP/ME/PS/PC/PV, com preparação de imagem antes do vídeo)
 *
 * Funciona como alternador entre os dois universos: o bloco da coleção
 * atual fica destacado; clicar no outro troca de modo.
 */
export function ModeBlocks({ active, onSelectAcervo, onSelectNovos }: ModeBlocksProps) {
  const isAcervo = active === "acervo";

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4" role="group" aria-label="Modos de prompts">
      {/* ── 1 · ACERVO CLÁSSICO — modos com vídeos ── */}
      <button
        type="button"
        onClick={onSelectAcervo}
        aria-current={isAcervo ? "true" : undefined}
        className={cn(
          "group flex flex-col rounded-2xl border p-3.5 sm:p-4 text-left transition-all duration-200 active:scale-[0.99]",
          isAcervo
            ? "border-emerald-400/40 bg-gradient-to-br from-emerald-500/[0.14] via-emerald-500/[0.06] to-transparent shadow-lg shadow-emerald-500/[0.08] ring-1 ring-emerald-400/25"
            : "border-border-card bg-white/[0.03] hover:border-emerald-400/30 hover:bg-white/[0.06]"
        )}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className={cn(
              "grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-lg sm:rounded-xl transition-colors",
              isAcervo
                ? "bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-md shadow-emerald-500/25"
                : "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400"
            )}
          >
            <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] sm:text-sm font-bold text-foreground">
              Modos com vídeos
            </p>
            <p className="mt-0.5 line-clamp-2 text-[9px] sm:text-[11px] leading-snug text-muted-foreground/70">
              Acervo clássico — POV em destaque, UGC, Selfie, Moda e mais.
            </p>
          </div>
        </div>
        <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tabular-nums text-emerald-300">
              {PROMPTS.length} prompts
            </span>
            <span
              className={cn(
                "hidden min-[420px]:inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-bold",
                isAcervo
                  ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                  : "border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-300/70"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              POV em destaque
            </span>
          </div>
          <ArrowRight
            className={cn(
              "h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-all",
              isAcervo
                ? "text-emerald-300"
                : "text-muted-foreground/40 group-hover:translate-x-0.5 group-hover:text-foreground"
            )}
          />
        </div>
      </button>

      {/* ── 2 · NOVOS FORMATOS — manual TikTok Shop ── */}
      <button
        type="button"
        onClick={onSelectNovos}
        aria-current={!isAcervo ? "true" : undefined}
        className={cn(
          "group flex flex-col rounded-2xl border p-3.5 sm:p-4 text-left transition-all duration-200 active:scale-[0.99]",
          !isAcervo
            ? "border-brand-purple/50 bg-gradient-to-br from-brand-purple/[0.16] via-brand-purple/[0.07] to-transparent shadow-lg shadow-brand-purple/[0.1] ring-1 ring-brand-purple/25"
            : "border-border-card bg-white/[0.03] hover:border-brand-purple/40 hover:bg-white/[0.06]"
        )}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className={cn(
              "grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-lg sm:rounded-xl transition-colors",
              !isAcervo
                ? "bg-brand-gradient text-white glow-purple"
                : "bg-brand-purple/15 border border-brand-purple/30 text-brand-purple"
            )}
          >
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] sm:text-sm font-bold text-foreground">
              Novos formatos
            </p>
            <p className="mt-0.5 line-clamp-2 text-[9px] sm:text-[11px] leading-snug text-muted-foreground/70">
              Manual TikTok Shop — FC, FP, ME, PS, PC e PV.
            </p>
          </div>
        </div>
        <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-brand-purple/25 bg-brand-purple/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tabular-nums text-brand-purple">
              {NOVOS_FORMATOS_TOTAL} prompts
            </span>
            <span
              className={cn(
                "hidden min-[420px]:inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-bold",
                !isAcervo
                  ? "border-brand-purple/40 bg-brand-purple/15 text-brand-purple"
                  : "border-brand-purple/20 bg-brand-purple/[0.07] text-brand-purple/70"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-purple" />
              6 categorias
            </span>
          </div>
          <ArrowRight
            className={cn(
              "h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-all",
              !isAcervo
                ? "text-brand-purple"
                : "text-muted-foreground/40 group-hover:translate-x-0.5 group-hover:text-foreground"
            )}
          />
        </div>
      </button>
    </div>
  );
}
