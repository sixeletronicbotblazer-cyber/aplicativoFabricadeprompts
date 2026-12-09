/**
 * Novos formatos — acervo do Manual_Prompts_TikTok_Shop.docx.
 *
 * 6 categorias × 5 prompts = 30 variações, identificadas por códigos
 * estáveis (FC, FP, ME, PS, PC, PV). Os textos (requisitos, prompt de
 * imagem, prompt de vídeo) são reproduzidos INTEGRALMENTE do documento,
 * sem resumo, reescrita ou alteração. Os códigos são as chaves estáveis:
 * uma nova execução da atualização atualiza estes mesmos registros.
 */
import nfData from "./novos-formatos-data.json";

export interface NovoFormatoPrompt {
  /** Código estável (ex.: "FC-01") — nunca alterar. */
  code: string;
  title: string;
  durationSeconds: number;
  meta: string;
  /** Condição específica da imagem, do documento ("Imagem necessária: …"). */
  imagemNecessaria: string;
  /** Bloco "Prompt de vídeo completo" integral (DURAÇÃO, corpo, CÂMERA, REGRAS, SEQUÊNCIA, FINAL). */
  videoPrompt: string;
}

export interface NovoFormatoCategoria {
  id: string;
  name: string;
  docTitle: string;
  /** As três categorias faceless recebem destaque visual e vêm primeiro. */
  faceless: boolean;
  /** Texto de "Antes de usar esta seção" (requisitos da imagem). */
  requisitos: string;
  /** Texto integral de "Prepare a imagem neste formato". */
  imagemPrompt: string;
  baseAproveitada: string;
  prompts: NovoFormatoPrompt[];
}

export interface NovosFormatosDoc {
  docTitle: string;
  docSubtitle: string;
  /** Parágrafos de "Como usar" (início do documento). */
  comoUsar: string[];
  /** Subseções de "Preparação e revisão". */
  preparacao: { title: string; text: string }[];
  categorias: NovoFormatoCategoria[];
}

export const NOVOS_FORMATOS = nfData as unknown as NovosFormatosDoc;

/** Total de prompts do acervo novo (30). */
export const NOVOS_FORMATOS_TOTAL = NOVOS_FORMATOS.categorias.reduce(
  (acc, c) => acc + c.prompts.length,
  0
);

/** Ordem de exibição: faceless primeiro (FC, FP, ME), depois PS, PC, PV. */
export const NF_CATEGORIAS: NovoFormatoCategoria[] = [
  ...NOVOS_FORMATOS.categorias.filter((c) => c.faceless),
  ...NOVOS_FORMATOS.categorias.filter((c) => !c.faceless),
];

export function getNfCategoria(id: string): NovoFormatoCategoria | undefined {
  return NOVOS_FORMATOS.categorias.find((c) => c.id === id);
}

export function findNfPrompt(code: string): NovoFormatoPrompt | undefined {
  for (const c of NOVOS_FORMATOS.categorias) {
    const p = c.prompts.find((p) => p.code === code);
    if (p) return p;
  }
  return undefined;
}

export function nfCategoriaDePrompt(code: string): NovoFormatoCategoria | undefined {
  return NOVOS_FORMATOS.categorias.find((c) => c.prompts.some((p) => p.code === code));
}

/**
 * Descrições curtas dos cards — fiel ao movimento descrito no documento
 * (cada frase resume apenas a SEQUÊNCIA EXATA do próprio prompt, sem
 * acrescentar câmera, efeitos ou ações que não estejam no texto).
 */
export const NF_DESCRICOES: Record<string, string> = {
  "FC-01": "Um passo curto em direção ao espelho e a mão livre alisa a lateral da roupa uma única vez.",
  "FC-02": "Tronco orienta 20 graus para o lado da mão livre, que afasta a barra lateral no máximo 2 cm e solta.",
  "FC-03": "A palma da mão livre desliza uma vez pela lateral da peça e a pose termina com a mão no quadril.",
  "FC-04": "Meio passo de até 15 cm para trás e um pequeno gesto de apresentação ao lado da roupa.",
  "FC-05": "Mudança de apoio entre as pernas, alisada lateral única e indicação para baixo com o indicador.",
  "FP-01": "Torso orienta 20 graus para o lado da mão livre, que passa uma vez por um trecho lateral da peça.",
  "FP-02": "Aproximação de apenas 10 cm do espelho e toque breve ao lado do detalhe já visível.",
  "FP-03": "A mão livre levanta 1 cm a barra lateral e solta, deixando o tecido retornar pelo próprio peso.",
  "FP-04": "Mão livre sobre a lateral do quadril e peso deslocado suavemente entre as pernas.",
  "FP-05": "Gesto curto de apresentação com a palma ao lado da peça e indicador apontando para baixo.",
  "ME-01": "Caminhada leve contínua na esteira com uma única passada da mão sobre a frente da roupa.",
  "ME-02": "Durante a caminhada, a mão acomoda 1 cm a barra lateral e solta, retomando o balanço dos braços.",
  "ME-03": "Toque único na borda do punho da manga, sem puxar, dobrar ou arregaçar.",
  "ME-04": "Toque único na borda frontal aberta da peça durante a caminhada, sem abrir mais ou fechar.",
  "ME-05": "Caminhada limpa e contínua, sem qualquer contato com o produto.",
  "PS-01": "Uma passada curta da palma sobre uma área lisa do tecido apoiado, sem cobrir a estampa inteira.",
  "PS-02": "A ponta de um dedo acompanha um trecho curto do acabamento escolhido, sem puxar o tecido.",
  "PS-03": "A mão ergue 1 cm uma pequena borda lateral da barra e a devolve à superfície.",
  "PS-04": "As duas mãos levantam a peça inteira 5 cm e a devolvem ao mesmo ponto, sem girar.",
  "PS-05": "Acomoda uma pequena dobra periférica e termina com apresentação da palma aberta ao lado da roupa.",
  "PC-01": "A mesma mão leva o cabide 5 cm em direção à câmera, sem girar o gancho.",
  "PC-02": "O cabide avança 5 cm e retorna à posição inicial pela mesma trajetória, sem giro.",
  "PC-03": "Com o cabide no suporte, a mão livre desliza uma única vez por uma região frontal lisa.",
  "PC-04": "A mão livre levanta 1 cm a borda lateral da barra e solta; o tecido retorna por gravidade.",
  "PC-05": "Apenas uma acomodação muito pequena da pegada no gancho, sem deslocar o produto.",
  "PV-01": "Passo curto de 10 cm, giro de 25 graus e afastamento de 2 cm da barra lateral.",
  "PV-02": "Uma mecha lateral vai para trás do ombro e a outra mão alisa uma pequena área da roupa.",
  "PV-03": "Mostra a frente, alisa a lateral uma vez e termina apontando para baixo ao lado da cintura.",
  "PV-04": "Toque único na borda do punho e tronco orienta 20 graus em três quartos.",
  "PV-05": "Passo curto à frente e retorno à marca inicial, sem cruzar as pernas nem tocar a roupa.",
};

/** Nota discreta exibida em cada prompt (regra do documento). */
export const NF_NOTA_VARIACAO =
  "Variação revisada por consistência textual; ainda não testada em gerador de vídeo.";

/** Aviso compacto exibido antes do prompt de vídeo. */
export const NF_AVISO_COMPACTO =
  "Confira se sua imagem atende às condições acima. Adapte o prompt à sua personagem e à peça antes de gerar.";

/** Campos editáveis que precisam ser preenchidos pelo usuário antes do uso. */
export const NF_CAMPOS_EDITAVEIS = ["{{CENÁRIO}}", "{{SUPERFÍCIE}}", "{{DETALHE_VISÍVEL}}"];
