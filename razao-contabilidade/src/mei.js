// Regras do MEI em 2026 (Agência Brasil, 02/01/2026; LC 123/2006, art. 18-A).
export const LIMITE_ANUAL = 81000;
export const LIMITE_MENSAL_ABERTURA = 6750;
export const TOLERANCIA = 0.2;
export const DAS = { comercio: 82.05, servicos: 86.05, ambos: 87.05 };
// Alíquota inicial do Simples Nacional, usada para estimar o DAS complementar sobre o excesso.
export const ALIQUOTA_EXCESSO = { comercio: 0.04, servicos: 0.06, ambos: 0.06 };

/**
 * mesAtual: 1 a 12, o mês corrente (o faturado vai até o fim do mês anterior).
 * mesAbertura: null se abriu antes do ano; 1 a 12 se abriu neste ano.
 */
export function simular({ faturado, media, atividade, mesAtual, mesAbertura }) {
  const mesesFeitos = mesAtual - 1;
  const mesesRestantes = 12 - mesesFeitos;
  const projetado = faturado + media * mesesRestantes;
  const mesesAtivos = mesAbertura ? 12 - mesAbertura + 1 : 12;
  const limite = mesAbertura ? LIMITE_MENSAL_ABERTURA * mesesAtivos : LIMITE_ANUAL;
  const teto = limite * (1 + TOLERANCIA);
  const folga = limite - projetado;

  let situacao;
  if (projetado <= limite) situacao = "cabe";
  else if (projetado <= teto) situacao = "excede-ate-20";
  else situacao = "excede-mais-20";

  const excesso = Math.max(0, projetado - limite);
  const dasComplementar = situacao === "excede-ate-20" ? excesso * ALIQUOTA_EXCESSO[atividade] : 0;

  // Em que mês o faturamento acumulado cruza o limite, mantendo a média informada.
  let mesEstouro = null;
  if (situacao !== "cabe" && media > 0) {
    let acumulado = faturado;
    for (let m = mesAtual; m <= 12; m++) {
      acumulado += media;
      if (acumulado > limite) {
        mesEstouro = m;
        break;
      }
    }
    if (faturado > limite) mesEstouro = mesAtual - 1;
  }

  return { projetado, limite, teto, folga, situacao, excesso, dasComplementar, mesEstouro, das: DAS[atividade], mesesRestantes };
}
