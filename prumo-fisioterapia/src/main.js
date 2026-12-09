import "./style.css";
import { PROFISSIONAIS, REGIOES, proximosHorarios } from "./agenda.js";

const pontos = document.querySelectorAll("[data-regiao]");
const regiaoTexto = document.querySelector("#rota-regiao");
const tratamento = document.querySelector("#rota-tratamento");
const quem = document.querySelector("#rota-quem");
const texto = document.querySelector("#rota-texto");
const horarios = document.querySelector("#horarios");
const reservar = document.querySelector("#reservar");

const diaSemana = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });
const diaMes = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });
const diaLongo = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const hora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

let atual = "lombar";
let escolhido = 0;
let livres = [];

function linkReserva() {
  const r = REGIOES[atual];
  const p = PROFISSIONAIS[r.quem];
  const h = livres[escolhido];
  const msg = [
    "Olá, Prumo. Quero marcar uma avaliação.",
    `Região: ${r.nome.toLowerCase()}.`,
    `Horário que vi no site: ${diaLongo.format(h)}, às ${hora.format(h)}, com ${p.nome}.`,
  ].join("\n");
  reservar.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  reservar.textContent = `Reservar ${diaSemana.format(h).replace(".", "")}, ${hora.format(h)}`;
}

function mostrar(chave) {
  atual = chave;
  escolhido = 0;
  const r = REGIOES[chave];
  const p = PROFISSIONAIS[r.quem];
  livres = proximosHorarios(r.quem);

  for (const b of pontos) b.setAttribute("aria-pressed", String(b.dataset.regiao === chave));
  regiaoTexto.textContent = r.nome;
  tratamento.textContent = r.tratamento;
  quem.textContent = `Com ${p.nome}`;
  texto.textContent = r.texto;

  horarios.innerHTML = livres
    .map(
      (h, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-i="${i}">
        <span>${diaSemana.format(h).replace(".", "")} ${diaMes.format(h)}</span><strong>${hora.format(h)}</strong>
      </button>`,
    )
    .join("");
  linkReserva();
}

for (const b of pontos) b.addEventListener("click", () => mostrar(b.dataset.regiao));

horarios.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-i]");
  if (!b) return;
  escolhido = Number(b.dataset.i);
  for (const outro of horarios.children) outro.setAttribute("aria-checked", String(outro === b));
  linkReserva();
});

mostrar(atual);
