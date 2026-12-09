// Regra de bolso usada por instaladores: 600 BTU/h por m² (800 com sol da tarde),
// válida para até 2 pessoas; cada pessoa a mais e cada aparelho que esquenta somam 600.
export const TAMANHOS = [7000, 9000, 12000, 18000, 24000, 30000, 36000];

export function calcularBtu({ area, sol, pessoas, aparelhos }) {
  const porMetro = sol ? 800 : 600;
  const pessoasExtras = Math.max(0, pessoas - 2);
  const partes = [`${area} m² × ${porMetro}`];
  if (pessoasExtras) partes.push(`${pessoasExtras} ${pessoasExtras === 1 ? "pessoa extra" : "pessoas extras"} × 600`);
  if (aparelhos) partes.push(`${aparelhos} ${aparelhos === 1 ? "aparelho" : "aparelhos"} × 600`);

  const total = area * porMetro + (pessoasExtras + aparelhos) * 600;
  const tamanho = TAMANHOS.find((t) => t >= total) ?? null;
  return { total, tamanho, partes };
}
