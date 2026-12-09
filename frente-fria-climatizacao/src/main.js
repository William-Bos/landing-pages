import "./style.css";
import { calcularBtu, TAMANHOS } from "./btu.js";

const form = document.querySelector("#calculo");
const area = form.querySelector("#area");
const areaSaida = form.querySelector("#area-saida");
const indicado = form.querySelector("#btu-indicado");
const conta = form.querySelector("#btu-conta");
const escala = form.querySelector("#escala");
const pedir = form.querySelector("#pedir");
const contadores = { pessoas: 2, aparelhos: 1 };
const limites = { pessoas: [1, 12], aparelhos: [0, 8] };

const milhar = (n) => n.toLocaleString("pt-BR");

escala.innerHTML = TAMANHOS.map((t) => `<li data-btu="${t}">${t / 1000}k</li>`).join("");

function ler() {
  return {
    area: Number(area.value),
    sol: form.querySelector('input[name="sol"]:checked').value === "sim",
    pessoas: contadores.pessoas,
    aparelhos: contadores.aparelhos,
  };
}

function atualizar() {
  const dados = ler();
  const r = calcularBtu(dados);

  areaSaida.textContent = `${dados.area} m²`;
  for (const [nome, valor] of Object.entries(contadores)) {
    form.querySelector(`#${nome}`).textContent = valor;
    form.querySelector(`[data-alvo="${nome}"][data-passo="-1"]`).disabled = valor <= limites[nome][0];
    form.querySelector(`[data-alvo="${nome}"][data-passo="1"]`).disabled = valor >= limites[nome][1];
  }

  indicado.textContent = r.tamanho ? milhar(r.tamanho) : "Acima de 36.000";
  conta.textContent = `Conta: ${r.partes.join(" + ")} = ${milhar(r.total)} BTU/h`;
  for (const li of escala.children) {
    li.classList.toggle("ativo", Number(li.dataset.btu) === r.tamanho);
  }

  const potencia = r.tamanho ? `${milhar(r.tamanho)} BTU` : "mais de 36.000 BTU";
  pedir.textContent = r.tamanho ? `Pedir orçamento para ${potencia}` : "Pedir visita técnica";

  const texto = [
    "Olá, Frente Fria. Quero um orçamento de instalação.",
    `Cômodo de ${dados.area} m², ${dados.sol ? "com" : "sem"} sol da tarde.`,
    `${dados.pessoas} ${dados.pessoas === 1 ? "pessoa" : "pessoas"} e ${dados.aparelhos} ${dados.aparelhos === 1 ? "aparelho" : "aparelhos"} que esquentam.`,
    `A calculadora do site indicou ${potencia}.`,
  ].join("\n");
  pedir.href = `https://wa.me/?text=${encodeURIComponent(texto)}`;
}

area.addEventListener("input", atualizar);
form.addEventListener("change", atualizar);
form.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-alvo]");
  if (!botao) return;
  const nome = botao.dataset.alvo;
  const [min, max] = limites[nome];
  contadores[nome] = Math.min(max, Math.max(min, contadores[nome] + Number(botao.dataset.passo)));
  atualizar();
});
form.addEventListener("submit", (e) => e.preventDefault());

atualizar();
