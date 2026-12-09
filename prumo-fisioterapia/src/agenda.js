// Dados fictícios: quem atende cada região e em que dias/horas cada fisioterapeuta trabalha.
export const PROFISSIONAIS = {
  rafael: { nome: "Rafael Kowalski", dias: [1, 2, 3, 4, 5], horas: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00"] },
  helena: { nome: "Helena Tozetto", dias: [1, 2, 3, 4, 5, 6], horas: ["13:00", "14:00", "15:00", "17:00", "18:00", "19:00"] },
  marina: { nome: "Marina Ishikawa", dias: [2, 4, 6], horas: ["08:00", "09:30", "11:00", "14:00", "15:30"] },
};

export const REGIOES = {
  cervical: {
    nome: "Pescoço",
    tratamento: "Fisioterapia ortopédica para a cervical",
    quem: "rafael",
    texto: "Comum em quem passa o dia no computador. O foco é soltar a musculatura e ajustar a postura de trabalho.",
  },
  ombro: {
    nome: "Ombro",
    tratamento: "Reabilitação de ombro",
    quem: "marina",
    texto: "Dor para levantar o braço, tendinite e bursite. Começa recuperando o movimento e depois a força.",
  },
  lombar: {
    nome: "Costas",
    tratamento: "Fisioterapia ortopédica e pilates clínico",
    quem: "rafael",
    texto: "Lombalgia, hérnia de disco e dor ao ficar sentado. Primeiro baixa a dor, depois fortalece o abdômen e o quadril.",
  },
  punho: {
    nome: "Punho e mão",
    tratamento: "Reabilitação de mão e punho",
    quem: "marina",
    texto: "Tendinite, túnel do carpo e dedo em gatilho. Inclui adaptar o jeito de usar o mouse e o celular.",
  },
  quadril: {
    nome: "Quadril",
    tratamento: "Fisioterapia ortopédica e esportiva",
    quem: "helena",
    texto: "Dor na virilha ou na lateral do quadril, comum em corredores e em quem fica muito tempo sentado.",
  },
  joelho: {
    nome: "Joelho",
    tratamento: "Reabilitação de joelho",
    quem: "helena",
    texto: "Condromalácia, lesão de menisco e dor para subir escada. Fortalecimento com carga medida sessão a sessão.",
  },
  tornozelo: {
    nome: "Tornozelo e pé",
    tratamento: "Fisioterapia esportiva",
    quem: "helena",
    texto: "Entorse, fascite plantar e dor no tendão de Aquiles. Inclui treino de equilíbrio para não torcer de novo.",
  },
  posop: {
    nome: "Pós-operatório",
    tratamento: "Reabilitação pós-cirúrgica",
    quem: "marina",
    texto: "Seguimos o protocolo do seu cirurgião e mandamos a evolução para ele quando for preciso.",
  },
};

// Gerador simples com semente: o mesmo dia mostra sempre os mesmos horários ocupados.
function sorteio(semente) {
  let s = semente;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function proximosHorarios(chaveProfissional, agora = new Date(), quantidade = 4) {
  const p = PROFISSIONAIS[chaveProfissional];
  const livres = [];
  const dia = new Date(agora);
  dia.setHours(0, 0, 0, 0);

  for (let i = 0; i < 21 && livres.length < quantidade; i++) {
    if (i > 0) dia.setDate(dia.getDate() + 1);
    if (!p.dias.includes(dia.getDay())) continue;
    const aleatorio = sorteio(dia.getFullYear() * 1000 + dia.getMonth() * 40 + dia.getDate() + chaveProfissional.length);
    for (const hora of p.horas) {
      const [h, m] = hora.split(":").map(Number);
      const inicio = new Date(dia);
      inicio.setHours(h, m);
      const ocupado = aleatorio() < 0.62;
      if (inicio - agora < 2 * 60 * 60 * 1000 || ocupado) continue;
      livres.push(inicio);
      if (livres.length >= quantidade) break;
    }
  }
  return livres;
}
