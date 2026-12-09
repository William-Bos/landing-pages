import "./style.css";
import { simular } from "./mei.js";

const form = document.querySelector("#simulador");
const faturado = form.querySelector("#faturado");
const media = form.querySelector("#media");
const atividade = form.querySelector("#atividade");
const abertura = form.querySelector("#abertura");
const comprovante = document.querySelector("#comprovante");
const linhas = document.querySelector("#cp-linhas");
const situacaoEl = document.querySelector("#cp-situacao");
const explica = document.querySelector("#cp-explica");
const enviar = document.querySelector("#enviar");

const hoje = new Date();
const ANO = 2026;
// A demonstração fica no ano das regras usadas. Depois de 2026, simula como se fosse dezembro.
const mesAtual = hoje.getFullYear() === ANO ? hoje.getMonth() + 1 : 12;
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

const real = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const realCurto = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

for (let m = 1; m <= mesAtual; m++) {
  abertura.insertAdjacentHTML("beforeend", `<option value="${m}">Em ${MESES[m - 1]} de 2026</option>`);
}
document.querySelector("#cp-data").textContent = hoje.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

function numero(input) {
  return Number(input.value.replace(/\D/g, "")) || 0;
}

function formatar(input) {
  const n = numero(input);
  input.value = n ? n.toLocaleString("pt-BR") : "";
}

function linha(rotulo, valor, classe = "") {
  return `<div class="${classe}"><dt>${rotulo}</dt><dd>${valor}</dd></div>`;
}

let anterior = "";

function atualizar() {
  const dados = {
    faturado: numero(faturado),
    media: numero(media),
    atividade: atividade.value,
    mesAtual,
    mesAbertura: abertura.value === "antes" ? null : Number(abertura.value),
  };
  const r = simular(dados);
  const ateMes = mesAtual > 1 ? MESES[mesAtual - 2] : "agora";

  linhas.innerHTML = [
    linha(`Faturado até ${ateMes}`, realCurto(dados.faturado)),
    linha(`${r.mesesRestantes} ${r.mesesRestantes === 1 ? "mês" : "meses"} × ${realCurto(dados.media)}`, realCurto(dados.media * r.mesesRestantes)),
    linha("Previsto para 2026", realCurto(r.projetado), "cp-total"),
    linha(dados.mesAbertura ? `Limite proporcional (${12 - dados.mesAbertura + 1} meses)` : "Limite do MEI", realCurto(r.limite)),
    linha("DAS mensal", real(r.das)),
  ].join("");

  let titulo;
  let texto;
  if (r.situacao === "cabe") {
    titulo = `Cabe no MEI. Folga de ${realCurto(r.folga)}`;
    texto =
      r.folga < r.limite * 0.1
        ? "Está perto do limite. Um mês acima da média já pode estourar, então vale acompanhar todo mês."
        : "Com esse ritmo você fecha o ano dentro do limite e continua pagando só o DAS fixo.";
  } else if (r.situacao === "excede-ate-20") {
    titulo = `Passa ${realCurto(r.excesso)} do limite`;
    texto = `Como fica abaixo de ${realCurto(r.teto)}, você paga um DAS complementar de cerca de ${real(r.dasComplementar)} sobre o excesso e vira ME em janeiro de 2027.`;
  } else {
    titulo = `Passa ${realCurto(r.excesso)} do limite`;
    const ritmo =
      dados.faturado > r.limite
        ? "Você já passou do limite."
        : r.mesEstouro
          ? `Pelo seu ritmo, o limite estoura em ${MESES[r.mesEstouro - 1]}.`
          : "";
    texto = `Acima de ${realCurto(r.teto)} o MEI é cancelado desde janeiro de 2026 e os impostos do ano são recalculados como ME. ${ritmo} Quanto antes migrar, menor a conta.`;
  }

  situacaoEl.dataset.situacao = r.situacao;
  situacaoEl.textContent = titulo;
  explica.textContent = texto;

  const msg = [
    "Olá, Razão Contabilidade. Fiz a simulação do MEI no site.",
    `Faturado em 2026 até ${ateMes}: ${realCurto(dados.faturado)}.`,
    `Média esperada: ${realCurto(dados.media)} por mês. Atividade: ${atividade.options[atividade.selectedIndex].text.toLowerCase()}.`,
    `Resultado: ${titulo}.`,
    r.situacao === "cabe" ? "Quero saber como funciona o plano MEI." : "Quero conversar sobre a saída do MEI.",
  ].join("\n");
  enviar.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  enviar.textContent = r.situacao === "cabe" ? "Mandar esta conta para um contador" : "Pedir ajuda para sair do MEI";

  if (r.situacao !== anterior) {
    comprovante.classList.remove("imprimindo");
    void comprovante.offsetWidth;
    comprovante.classList.add("imprimindo");
    anterior = r.situacao;
  }
}

for (const campo of [faturado, media]) {
  campo.addEventListener("input", () => {
    const fim = campo.value.length - campo.selectionEnd;
    formatar(campo);
    const pos = Math.max(0, campo.value.length - fim);
    campo.setSelectionRange(pos, pos);
    atualizar();
  });
}
form.addEventListener("change", atualizar);
form.addEventListener("submit", (e) => e.preventDefault());

atualizar();
