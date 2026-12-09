"use client";

import { BookOpen, Hand, Image as ImageIcon, Info, PenLine, Repeat, ScanFace, Shirt, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { NOVOS_FORMATOS } from "@/lib/novos-formatos";

/**
 * Guia rápido "Como usar estes prompts" — usa as orientações do início
 * do documento (Como usar + Preparação e revisão), com leitura simples
 * e confortável no celular.
 */
export function NovosFormatosGuideDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const d = NOVOS_FORMATOS;

  const passos = [
    {
      icon: ImageIcon,
      titulo: "Escolha a categoria pela imagem inicial",
      texto: d.comoUsar[0],
    },
    {
      icon: Shirt,
      titulo: "Use a referência da personagem e a foto do produto",
      texto: d.preparacao.find((p) => p.title === "Referências de imagem")?.text ?? "",
    },
    {
      icon: PenLine,
      titulo: "Preencha os campos editáveis",
      texto: d.preparacao.find((p) => p.title === "Campos para preencher")?.text ?? "",
    },
    {
      icon: Hand,
      titulo: "Confira a mão livre e a orientação no espelho",
      texto: d.preparacao.find((p) => p.title === "Mão e orientação")?.text ?? "",
    },
    {
      icon: Repeat,
      titulo: "Escolha movimentos compatíveis com a roupa",
      texto: d.preparacao.find((p) => p.title === "Produto e tecido")?.text ?? "",
    },
    {
      icon: ScanFace,
      titulo: "O que revisar quando o resultado apresentar problemas",
      texto: d.preparacao.find((p) => p.title === "Se o resultado falhar")?.text ?? "",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92vh] overflow-hidden p-0 gap-0 rounded-2xl border-border-card bg-popover/98 backdrop-blur-2xl max-w-[95vw] sm:max-w-xl"
      >
        <div className="relative flex max-h-[92vh] flex-col overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute right-3 sm:right-4 top-3 sm:top-4 z-20 grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-black/30 text-white/70 backdrop-blur-md transition-colors hover:text-white hover:bg-black/50"
            aria-label="Fechar"
          >
            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          <div className="min-h-0 flex-1 overflow-y-auto scrollbar-premium p-4 sm:p-5 lg:p-6">
            <DialogTitle className="flex items-center gap-2 pr-10 text-base sm:text-lg font-bold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-gradient">
                <BookOpen className="h-3.5 w-3.5 text-white" />
              </span>
              Como usar estes prompts
            </DialogTitle>
            <DialogDescription className="mt-1 text-[12px] sm:text-[13px] text-muted-foreground">
              Orientações do Manual de Prompts de moda para TikTok Shop.
            </DialogDescription>

            {/* Passos numerados */}
            <ol className="mt-4 space-y-3">
              {passos.map((p, i) => (
                <li
                  key={p.titulo}
                  className="rounded-xl border border-border-subtle bg-background/60 p-3.5"
                >
                  <p className="flex items-center gap-2 text-[12px] sm:text-[13px] font-bold text-foreground">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-brand-purple/20 text-[10px] font-bold text-brand-purple">
                      {i + 1}
                    </span>
                    <p.icon className="h-3.5 w-3.5 shrink-0 text-brand-purple/80" />
                    {p.titulo}
                  </p>
                  <p className="mt-1.5 pl-7 whitespace-pre-line text-[12px] leading-relaxed text-muted-foreground">
                    {p.texto}
                  </p>
                </li>
              ))}
            </ol>

            {/* Tempos de sequência — parágrafo dedicado do documento */}
            <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-3.5">
              <p className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Info className="h-3 w-3" />
                Duração e formato
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/80">
                {d.comoUsar[3]}
              </p>
            </div>

            {/* Sobre a revisão — nota honesta */}
            <p className="mt-3 rounded-xl border border-border-subtle bg-white/[0.02] p-3.5 text-[11px] leading-relaxed text-muted-foreground/70">
              {d.comoUsar[4]}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
