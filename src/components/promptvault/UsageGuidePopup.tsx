"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  ImageIcon,
  Info,
  Pencil,
  RefreshCw,
  Scan,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UsageGuidePopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /**
   * "onboarding" — first-access popup (main button:
   * "ENTENDI, QUERO EXPLORAR OS PROMPTS").
   * "manual" — reopened from "Guia de uso dos prompts" / prompt details.
   */
  variant?: "onboarding" | "manual";
}

/* ─── Checklist items (fixed grammar on item 3 per spec §3) ─── */
const CHECKLIST_ITEMS = [
  "Li o prompt completo.",
  "Adaptei personagem, roupa e produto.",
  "Conferi se a imagem corresponde ao enquadramento solicitado.",
  "Revisei cenário, ângulo de câmera e movimento.",
  "Verifiquei se a ferramenta de IA aceita esse tipo de referência.",
];

/**
 * Educational usage guide.
 * Opened: (a) once on first access to the library (onboarding variant),
 * (b) from "Guia de uso dos prompts" (info bar / search "?"),
 * (c) from "Como usar corretamente?" inside a prompt's details.
 */
export function UsageGuidePopup({ open, onOpenChange, variant = "manual" }: UsageGuidePopupProps) {
  /** Checklist local state — purely advisory, never blocks copying. */
  const [checked, setChecked] = useState<boolean[]>(() => CHECKLIST_ITEMS.map(() => false));
  const toggleCheck = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[88vh] w-full flex-col gap-0 overflow-hidden border-border-card bg-surface-card p-0 sm:max-w-xl">
        {/* ── Header ── */}
        <DialogHeader className="shrink-0 space-y-1.5 border-b border-border-subtle px-5 pb-4 pt-5 sm:px-6">
          <DialogTitle className="flex items-start gap-2.5 pr-8 text-left text-[15px] leading-snug sm:text-lg">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm shadow-amber-500/25">
              <HelpCircle className="h-4 w-4 text-white" />
            </span>
            Antes de usar seus prompts, leia estas orientações.
          </DialogTitle>
          <DialogDescription className="text-left text-[13px]">
            Alguns ajustes simples fazem toda a diferença no resultado dos seus vídeos com IA.
          </DialogDescription>
        </DialogHeader>

        {/* ── Scrollable content ── */}
        <div className="max-h-[68vh] min-h-0 flex-auto space-y-5 overflow-y-auto px-5 py-5 scrollbar-premium sm:px-6">
          {/* ── ORIENTAÇÃO 01 — Leia e personalize ── */}
          <section>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-purple/20 text-[11px] font-bold text-brand-purple">01</span>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-400">
                <Pencil className="h-3.5 w-3.5" />
                Leia e personalize
              </h3>
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/85">
              Os prompts são <span className="font-bold text-amber-400">bases editáveis</span>. Antes de utilizá-los, leia o comando completo e adapte as informações do seu produto, personagem, roupa, cenário e movimento.
            </p>
            <p className="mt-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">
              Se preferir, copie o prompt para um bloco de notas ou documento para realizar as alterações com mais facilidade.
            </p>
          </section>

          {/* ── ORIENTAÇÃO 02 — Use uma imagem compatível ── */}
          <section>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-purple/20 text-[11px] font-bold text-brand-purple">02</span>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-cyan">
                <ImageIcon className="h-3.5 w-3.5" />
                Use uma imagem compatível
              </h3>
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/85">
              Confira se a imagem de referência <span className="font-bold text-brand-cyan">corresponde ao enquadramento e ao estilo</span> solicitado pelo prompt.
            </p>
            <div className="mt-2 rounded-lg border border-brand-cyan/15 bg-brand-cyan/[0.05] px-3 py-2.5 text-[12px] leading-relaxed text-foreground/80">
              <p className="mb-1 font-semibold text-brand-cyan">Exemplo prático:</p>
              <p>
                Se o prompt foi criado para uma modelo <span className="font-semibold">Faceless</span>, com o rosto fora do enquadramento, utilize uma imagem compatível com essa composição. Uma foto de perfil, de corpo inteiro com o rosto visível ou um close apenas dos pés pode alterar completamente o resultado.
              </p>
            </div>
            <div className="mt-2.5">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                Também é importante conferir:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Posição e enquadramento do personagem",
                  "Visibilidade do rosto",
                  "Posição do corpo",
                  "Roupa ou produto utilizado",
                  "Ângulo da câmera",
                  "Cenário e iluminação",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ── ORIENTAÇÃO 03 — Revise o resultado da IA ── */}
          <section>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-purple/20 text-[11px] font-bold text-brand-purple">03</span>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-pink">
                <RefreshCw className="h-3.5 w-3.5" />
                Revise o resultado da IA
              </h3>
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/85">
              Ferramentas de inteligência artificial podem interpretar o mesmo comando de maneiras diferentes. Caso o resultado não corresponda ao esperado, <span className="font-bold text-brand-pink">revise o prompt, a imagem de referência e as configurações da ferramenta</span>.
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
              Ajustes e novas gerações podem ser necessários para chegar ao resultado ideal.
            </p>
          </section>

          {/* ── CHECKLIST PRÁTICO (spec §3) ── */}
          <section className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 sm:p-4">
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <ClipboardCheck className="h-3.5 w-3.5 text-amber-400" />
              Checklist antes de gerar
            </p>
            <div className="space-y-1.5">
              {CHECKLIST_ITEMS.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleCheck(i)}
                  aria-pressed={checked[i]}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] leading-snug transition-colors",
                    checked[i]
                      ? "bg-emerald-500/10 text-foreground"
                      : "bg-white/[0.02] text-foreground/75 hover:bg-white/[0.05]"
                  )}
                >
                  <span
                    className={cn(
                      "grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors",
                      checked[i] ? "border-emerald-400 bg-emerald-500/20" : "border-white/20 bg-transparent"
                    )}
                    aria-hidden="true"
                  >
                    {checked[i] && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                  </span>
                  <span className={cn(checked[i] && "text-emerald-300")}>{item}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground/50">
              Apenas uma orientação — não é preciso marcar para copiar o prompt.
            </p>
          </section>

          {/* ── EXEMPLO VISUAL FACELESS (spec §4) ── */}
          <section>
            <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-purple">
              <Scan className="h-3.5 w-3.5" />
              Exemplo: como escolher a imagem para um prompt Faceless
            </p>
            <p className="mb-3 text-[12px] leading-relaxed text-foreground/75">
              Se o exemplo mostra uma modelo com o rosto fora do quadro, procure usar uma imagem inicial com enquadramento semelhante.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {/* Compatível */}
              <figure className="overflow-hidden rounded-xl border border-emerald-500/25 bg-black/30">
                <div className="relative aspect-[9/16] max-h-44 w-full sm:aspect-[3/4]">
                  <FacelessFrame compatible />
                </div>
                <figcaption className="flex items-center justify-center gap-1.5 border-t border-emerald-500/25 bg-emerald-500/10 px-2 py-1.5 text-[10px] sm:text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  Imagem compatível
                </figcaption>
              </figure>

              {/* Incompatível */}
              <figure className="overflow-hidden rounded-xl border border-amber-500/25 bg-black/30">
                <div className="relative aspect-[9/16] max-h-44 w-full sm:aspect-[3/4]">
                  <FacelessFrame compatible={false} />
                </div>
                <figcaption className="flex items-center justify-center gap-1.5 border-t border-amber-500/25 bg-amber-500/10 px-2 py-1.5 text-[10px] sm:text-[11px] font-bold text-amber-400">
                  <Info className="h-3 w-3 shrink-0" />
                  Imagem incompatível
                </figcaption>
              </figure>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground/70">
              <span className="text-emerald-400">Compatível:</span> enquadramento semelhante ao solicitado, sem mostrar o rosto quando essa for a intenção do prompt. <span className="text-amber-400">Incompatível:</span> enquadramento muito diferente, como retrato do rosto, quando o prompt exige uma tomada mais ampla do corpo.
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground/70">
              Se desejar utilizar uma imagem diferente, adapte também o texto do prompt para corresponder à nova composição.
            </p>
          </section>

          {/* ── AVISO FINAL (spec §1) ── */}
          <section className="rounded-xl border border-brand-purple/20 bg-brand-purple/[0.05] px-3.5 py-3">
            <p className="flex items-start gap-2 text-[12px] leading-relaxed text-foreground/80">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-purple" />
              Esta biblioteca oferece prompts editáveis e referências para orientar suas criações. Os resultados podem variar conforme a ferramenta, a imagem utilizada e as adaptações feitas no comando.
            </p>
          </section>
        </div>

        {/* ── Footer ── */}
        <DialogFooter className="shrink-0 border-t border-border-subtle px-5 py-4 sm:px-6">
          <DialogClose asChild>
            <Button
              type="button"
              className="h-11 w-full gap-2 rounded-xl bg-brand-gradient text-[12px] font-bold text-white shadow-sm shadow-brand-purple/25 hover:brightness-110 sm:w-auto sm:px-6 sm:text-[13px]"
            >
              <BookOpen className="h-4 w-4" />
              {variant === "onboarding"
                ? "ENTENDI, QUERO EXPLORAR OS PROMPTS"
                : "Entendi, fechar"}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Illustrative Faceless framing figures (abstract silhouettes —
       NOT real prompt previews, per spec §4) ─── */
function FacelessFrame({ compatible }: { compatible: boolean }) {
  return (
    <svg viewBox="0 0 90 160" className="h-full w-full" role="img" aria-label={compatible ? "Ilustração: modelo com rosto fora do enquadramento (compatível)" : "Ilustração: retrato com rosto visível (incompatível para prompt Faceless)"}>
      {/* frame background */}
      <rect x="0" y="0" width="90" height="160" fill="#141220" />
      {/* soft backdrop */}
      <rect x="8" y="10" width="74" height="140" rx="6" fill="#1d1a2e" />
      {compatible ? (
        <>
          {/* head cropped OUT of the top edge — only chin sliver visible */}
          <circle cx="45" cy="-6" r="18" fill="#2b2740" />
          {/* neck + shoulders (neck-down framing) */}
          <rect x="40" y="8" width="10" height="12" rx="4" fill="#2b2740" />
          <path d="M25 30 Q45 20 65 30 L68 74 Q45 82 22 74 Z" fill="#2b2740" />
          {/* waist/hips hint, cut before thighs */}
          <rect x="27" y="74" width="36" height="46" rx="10" fill="#232036" />
          {/* dashed cut line at top edge indicating face exclusion */}
          <line x1="4" y1="12" x2="86" y2="12" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="45" y="9" textAnchor="middle" fontSize="7" fill="#34d399" fontWeight="bold">rosto fora do quadro</text>
          <text x="45" y="138" textAnchor="middle" fontSize="7" fill="#6b6885">pescoço → coxas</text>
        </>
      ) : (
        <>
          {/* full portrait: face visible inside the frame */}
          <circle cx="45" cy="26" r="13" fill="#2b2740" />
          {/* face features hinted */}
          <circle cx="40" cy="24" r="1.6" fill="#4a4670" />
          <circle cx="50" cy="24" r="1.6" fill="#4a4670" />
          <path d="M41 31 Q45 34 49 31" stroke="#4a4670" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* full body visible */}
          <path d="M28 46 Q45 38 62 46 L65 96 Q45 104 25 96 Z" fill="#2b2740" />
          <rect x="28" y="96" width="34" height="30" rx="8" fill="#232036" />
          <rect x="30" y="126" width="12" height="26" rx="5" fill="#1d1a2e" />
          <rect x="48" y="126" width="12" height="26" rx="5" fill="#1d1a2e" />
          <line x1="4" y1="12" x2="86" y2="12" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="45" y="9" textAnchor="middle" fontSize="7" fill="#fbbf24" fontWeight="bold">rosto visível</text>
          <text x="45" y="157" textAnchor="middle" fontSize="7" fill="#6b6885">corpo inteiro + rosto</text>
        </>
      )}
    </svg>
  );
}
