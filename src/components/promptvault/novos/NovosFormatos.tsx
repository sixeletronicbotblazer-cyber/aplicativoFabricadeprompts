"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  Check,
  ClipboardList,
  Copy,
  Image as ImageIcon,
  Info,
  ScanFace,
  Smartphone,
  Sparkles,
  Timer,
  Video,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { copyText } from "@/lib/copy";
import {
  NF_AVISO_COMPACTO,
  NF_CATEGORIAS,
  NF_CAMPOS_EDITAVEIS,
  NF_DESCRICOES,
  NF_NOTA_VARIACAO,
  NOVOS_FORMATOS,
  NOVOS_FORMATOS_TOTAL,
  type NovoFormatoCategoria,
  type NovoFormatoPrompt,
} from "@/lib/novos-formatos";
import { NovosFormatosGuideDialog } from "./NovosFormatosGuide";

/* ────────────────────────────────────────────────────────────────────
   Bloco compartilhado: preparação da imagem ("Prepare sua imagem
   antes de animar") — sempre disponível para consulta; nunca obriga
   o usuário a gerar outra imagem se ele já tiver uma compatível.
   ──────────────────────────────────────────────────────────────────── */

function PreparacaoBloco({
  categoria,
  onIrParaPrompts,
}: {
  categoria: NovoFormatoCategoria;
  onIrParaPrompts: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copiarImagemPrompt = async () => {
    const ok = await copyText(categoria.imagemPrompt);
    if (ok) {
      setCopied(true);
      toast.success("Prompt copiado!");
      setTimeout(() => setCopied(false), 1600);
    } else {
      toast.error("Não foi possível copiar.");
    }
  };

  const temCampoEditavel = NF_CAMPOS_EDITAVEIS.some((f) =>
    categoria.imagemPrompt.includes(f)
  );

  return (
    <section
      aria-label="Prepare sua imagem antes de animar"
      className="rounded-2xl border border-border-card bg-white/[0.02] p-4 sm:p-5 lg:p-6"
    >
      {/* Título + explicação */}
      <div className="flex items-start gap-3">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-purple/15 border border-brand-purple/25">
          <ImageIcon className="h-4 w-4 text-brand-purple" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-foreground">
            Prepare sua imagem antes de animar
          </h3>
          <p className="mt-1 text-[12px] sm:text-[13px] leading-relaxed text-muted-foreground">
            Os prompts desta categoria precisam de uma imagem inicial compatível.
            Confira o enquadramento, a posição da personagem, a roupa e as mãos
            antes de gerar o vídeo.
          </p>
        </div>
      </div>

      {/* A. Como sua imagem precisa estar (requisitos do documento) */}
      <div className="mt-4 sm:mt-5 rounded-xl border border-border-subtle bg-background/60 p-3.5 sm:p-4">
        <p className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
          <ClipboardList className="h-3 w-3" />
          A · Como sua imagem precisa estar
        </p>
        <p className="mt-2 whitespace-pre-line text-[12px] sm:text-[13px] leading-relaxed text-foreground/85">
          {categoria.requisitos}
        </p>
      </div>

      {/* B. Prompt para preparar a imagem (integral + copiar) */}
      <div className="mt-3 rounded-xl border border-border-subtle bg-background/60 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-purple">
            <Sparkles className="h-3 w-3" />
            B · Prompt para preparar a imagem
          </p>
          <button
            type="button"
            onClick={copiarImagemPrompt}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[11px] sm:text-xs font-bold transition-all active:scale-95",
              copied
                ? "bg-emerald-500/90 text-white"
                : "bg-brand-turquesa/90 text-white hover:bg-brand-turquesa"
            )}
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" /> Copiado
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copiar prompt de imagem
              </>
            )}
          </button>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground/60">
          Copia somente o texto do prompt de preparação da imagem.
        </p>
        <div className="mt-2 rounded-lg border border-white/10 bg-black/40">
          <p className="max-h-56 overflow-y-auto whitespace-pre-line scrollbar-premium p-3 sm:p-4 text-[12px] leading-[1.7] text-foreground/85">
            {categoria.imagemPrompt}
          </p>
        </div>
        {temCampoEditavel && (
          <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-amber-300/80">
            <Info className="mt-0.5 h-3 w-3 shrink-0" />
            Este prompt tem campos entre chaves (como {"{{CENÁRIO}}"}) que você
            precisa preencher com valores reais antes de usar.
          </p>
        )}
      </div>

      {/* C. Já tenho a imagem pronta */}
      <button
        type="button"
        onClick={onIrParaPrompts}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-3 text-[13px] sm:text-sm font-bold text-emerald-300 transition-colors hover:bg-emerald-500/[0.14]"
      >
        <ArrowDown className="h-4 w-4" />
        Já tenho a imagem pronta
      </button>
      <p className="mt-1.5 text-center text-[10px] text-muted-foreground/50">
        Se você já tem uma cena final compatível, use-a como primeiro quadro —
        a preparação continua disponível aqui para consulta.
      </p>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────
   Card do prompt (código, título, duração, descrição curta, Ver prompt)
   Sem imagens, thumbnails ou vídeos — identidade visual do app.
   ──────────────────────────────────────────────────────────────────── */

function PromptNFCard({
  prompt,
  onOpen,
}: {
  prompt: NovoFormatoPrompt;
  onOpen: () => void;
}) {
  const descricao = NF_DESCRICOES[prompt.code] ?? "";
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full flex-col rounded-xl border border-border-card bg-white/[0.03] p-3.5 sm:p-4 text-left transition-all hover:border-brand-purple/40 hover:bg-white/[0.06]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-md bg-brand-purple/15 border border-brand-purple/30 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold tracking-wide text-brand-purple">
          {prompt.code}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold tabular-nums text-muted-foreground/70">
          <Timer className="h-3 w-3" />
          {prompt.durationSeconds}s
        </span>
      </div>
      <h4 className="mt-2.5 text-[13px] sm:text-sm font-bold leading-snug text-foreground group-hover:text-white">
        {prompt.title}
      </h4>
      {descricao && (
        <p className="mt-1.5 flex-1 text-[11px] sm:text-[12px] leading-relaxed text-muted-foreground/70">
          {descricao}
        </p>
      )}
      <span className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-card bg-white/5 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-foreground/80 transition-colors group-hover:bg-brand-purple/20 group-hover:text-white">
        Ver prompt
      </span>
    </button>
  );
}

/* ────────────────────────────────────────────────────────────────────
   Modal do prompt (título/duração → imagem necessária → aviso →
   prompt completo → copiar → link da preparação → nota discreta)
   ──────────────────────────────────────────────────────────────────── */

export function NovoPromptModal({
  prompt,
  open,
  onOpenChange,
  onConsultarPreparacao,
}: {
  prompt: NovoFormatoPrompt | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConsultarPreparacao: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copiarCompleto = async () => {
    if (!prompt) return;
    const ok = await copyText(prompt.videoPrompt);
    if (ok) {
      setCopied(true);
      toast.success("Prompt copiado!");
      setTimeout(() => setCopied(false), 1600);
    } else {
      toast.error("Não foi possível copiar.");
    }
  };

  const temCampoEditavel = prompt
    ? NF_CAMPOS_EDITAVEIS.some((f) => prompt.videoPrompt.includes(f))
    : false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[94vh] sm:max-h-[92vh] overflow-hidden p-0 gap-0 rounded-2xl border-border-card bg-popover/98 backdrop-blur-2xl max-w-[95vw] sm:max-w-2xl lg:max-w-3xl"
      >
        {prompt && (
          <div className="flex max-h-[94vh] sm:max-h-[92vh] flex-col overflow-hidden">
            {/* Close */}
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="absolute right-3 sm:right-4 top-3 sm:top-4 z-20 grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-black/30 text-white/70 backdrop-blur-md transition-colors hover:text-white hover:bg-black/50"
              aria-label="Fechar"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <div className="min-h-0 flex-1 overflow-y-auto scrollbar-premium p-4 sm:p-5 lg:p-6">
              {/* A. Título e duração */}
              <div className="pr-10 sm:pr-12">
                <DialogTitle className="text-base sm:text-lg lg:text-xl font-bold tracking-tight">
                  <span className="mr-2 rounded-md bg-brand-purple/15 border border-brand-purple/30 px-1.5 py-0.5 text-[11px] font-bold text-brand-purple align-middle">
                    {prompt.code}
                  </span>
                  {prompt.title}
                </DialogTitle>
                <DialogDescription className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-xs text-muted-foreground">
                  <Timer className="h-3 w-3" />
                  {prompt.meta}
                </DialogDescription>
              </div>

              {/* B. Imagem necessária */}
              <div className="mt-3 sm:mt-4 rounded-xl border border-brand-cyan/20 bg-brand-cyan/[0.05] p-3 sm:p-4">
                <p className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                  <ImageIcon className="h-3 w-3" />
                  Imagem necessária
                </p>
                <p className="mt-1.5 text-[12px] sm:text-[13px] leading-relaxed text-foreground/85">
                  {prompt.imagemNecessaria}
                </p>
              </div>

              {/* C. Aviso compacto */}
              <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-snug text-muted-foreground">
                <Info className="mt-0.5 h-3 w-3 shrink-0 text-brand-purple/70" />
                {NF_AVISO_COMPACTO}
              </p>

              {/* D. Prompt de vídeo completo */}
              <div className="mt-3 sm:mt-4">
                <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">
                  Prompt de vídeo
                </p>
                <div className="relative rounded-xl border border-white/10 bg-black/40 overflow-hidden">
                  <div className="max-h-[34vh] sm:max-h-[40vh] overflow-y-auto scrollbar-premium">
                    <pre className="whitespace-pre-wrap break-words p-3.5 sm:p-5 text-[12px] leading-[1.7] text-foreground/90 font-mono selection:bg-brand-purple/30">
                      {prompt.videoPrompt}
                    </pre>
                  </div>
                </div>
                {temCampoEditavel && (
                  <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-amber-300/80">
                    <Info className="mt-0.5 h-3 w-3 shrink-0" />
                    Preencha os campos entre chaves (como {"{{CENÁRIO}}"} e{" "}
                    {"{{SUPERFÍCIE}}"}) com valores reais antes de usar o prompt.
                  </p>
                )}
              </div>

              {/* E. Botão principal */}
              <Button
                type="button"
                onClick={copiarCompleto}
                className={cn(
                  "mt-3.5 sm:mt-4 h-10 sm:h-11 w-full gap-2 rounded-xl text-[13px] sm:text-[15px] font-bold border-0 transition-all active:scale-[0.97]",
                  copied
                    ? "bg-emerald-500/90 text-white hover:bg-emerald-500"
                    : "bg-brand-turquesa text-white hover:brightness-110 shadow-md shadow-brand-turquesa/20"
                )}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copiar prompt completo
                  </>
                )}
              </Button>
              <p className="mt-1.5 text-center text-[10px] text-muted-foreground/50">
                Copia somente o prompt de vídeo completo deste item.
              </p>

              {/* F. Link secundário */}
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onConsultarPreparacao();
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-[12px] sm:text-[13px] font-semibold text-brand-purple underline-offset-2 hover:underline"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Consultar preparação da imagem
              </button>

              {/* G. Observação discreta */}
              <p className="mt-3 border-t border-border-subtle pt-2.5 text-[10px] leading-snug text-muted-foreground/50">
                {NF_NOTA_VARIACAO}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ────────────────────────────────────────────────────────────────────
   Visão de uma categoria (preparação + lista de prompts)
   ──────────────────────────────────────────────────────────────────── */

export function NovosFormatoCategoriaView({
  categoria,
  onOpenGuide,
}: {
  categoria: NovoFormatoCategoria;
  onOpenGuide: () => void;
}) {
  const [selected, setSelected] = useState<NovoFormatoPrompt | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const scrollToPrompts = () => {
    document
      .getElementById("nf-prompts-lista")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Cabeçalho da categoria */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md bg-brand-purple/15 border border-brand-purple/30 px-2 py-0.5 text-[11px] font-bold text-brand-purple">
            {categoria.id}
          </span>
          {categoria.faceless && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
              <Smartphone className="h-3 w-3" /> Faceless
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-border-card bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-muted-foreground">
            <ScanFace className="h-3 w-3" /> {categoria.prompts.length} prompts
          </span>
          <button
            type="button"
            onClick={onOpenGuide}
            className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-border-card bg-white/[0.03] px-3 text-[11px] sm:text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.07] hover:text-foreground"
          >
            <Info className="h-3.5 w-3.5" />
            Como usar estes prompts
          </button>
        </div>
        <h2 className="mt-2 text-lg sm:text-xl font-bold text-foreground">
          {categoria.name}
        </h2>
        <p className="mt-1 text-[12px] sm:text-sm text-muted-foreground/70">
          {NOVOS_FORMATOS.docSubtitle}
        </p>
      </div>

      {/* Preparação da imagem */}
      <PreparacaoBloco categoria={categoria} onIrParaPrompts={scrollToPrompts} />

      {/* Lista de prompts */}
      <div id="nf-prompts-lista" className="scroll-mt-20">
        <div className="mb-3 flex items-center gap-2.5 sm:gap-3">
          <div className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-lg bg-emerald-500/20 border border-emerald-500/30">
            <Video className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-400" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 tracking-wide">
            Prompts de vídeo
          </h3>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/25 px-2 py-0.5 text-[11px] font-bold tabular-nums text-emerald-400">
            {categoria.prompts.length}
          </span>
          <div className="flex-1 h-px bg-emerald-500/15" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {categoria.prompts.map((p) => (
            <PromptNFCard
              key={p.code}
              prompt={p}
              onOpen={() => {
                setSelected(p);
                setModalOpen(true);
              }}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <NovoPromptModal
        prompt={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onConsultarPreparacao={scrollToPrompts}
      />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────
   Visão geral ("Novos formatos") — 6 categorias, faceless primeiro
   ──────────────────────────────────────────────────────────────────── */

const CAT_ICON: Record<string, React.ElementType> = {
  FC: Smartphone,
  FP: ScanFace,
  ME: Video,
  PS: ImageIcon,
  PC: ImageIcon,
  PV: ScanFace,
};

export function NovosFormatosOverview({
  onSelectCategory,
  onOpenGuide,
}: {
  onSelectCategory: (id: string) => void;
  onOpenGuide: () => void;
}) {
  const guide = useMemo(() => NOVOS_FORMATOS, []);
  void guide;
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
            <Sparkles className="h-3 w-3" /> Novos formatos
          </span>
          <span className="inline-flex items-center rounded-full border border-border-card bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-muted-foreground">
            {NOVOS_FORMATOS_TOTAL} prompts · 6 categorias
          </span>
          <button
            type="button"
            onClick={onOpenGuide}
            className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-border-card bg-white/[0.03] px-3 text-[11px] sm:text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.07] hover:text-foreground"
          >
            <Info className="h-3.5 w-3.5" />
            Como usar estes prompts
          </button>
        </div>
        <h2 className="mt-2 text-lg sm:text-xl font-bold text-foreground">
          {NOVOS_FORMATOS.docTitle}
        </h2>
        <p className="mt-1 max-w-3xl text-[12px] sm:text-sm leading-relaxed text-muted-foreground/70">
          {NOVOS_FORMATOS.docSubtitle} Escolha a categoria pela imagem inicial —
          cada seção traz o prompt para preparar essa imagem antes de animar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {NF_CATEGORIAS.map((cat) => {
          const Icon = CAT_ICON[cat.id] ?? Video;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={cn(
                "group flex flex-col rounded-2xl border p-4 text-left transition-all hover:bg-white/[0.06]",
                cat.faceless
                  ? "border-amber-400/30 bg-gradient-to-b from-amber-500/[0.08] to-transparent hover:border-amber-400/50"
                  : "border-border-card bg-white/[0.03] hover:border-brand-purple/40"
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                    cat.faceless
                      ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md shadow-amber-500/20"
                      : "bg-brand-purple/15 border border-brand-purple/30 text-brand-purple"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                    {cat.id} · {cat.prompts.length} prompts
                  </p>
                  <h3 className="text-sm font-bold text-foreground">
                    {cat.name}
                  </h3>
                </div>
                {cat.faceless && (
                  <span className="ml-auto shrink-0 rounded-full border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                    Faceless
                  </span>
                )}
              </div>
              <p className="mt-2.5 line-clamp-2 flex-1 text-[12px] leading-relaxed text-muted-foreground/70">
                {cat.requisitos}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-purple group-hover:underline">
                Ver categoria
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
