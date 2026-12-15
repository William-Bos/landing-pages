<!-- Parte técnica (antigo README). O README.md da raiz é a vitrine para clientes. -->

# Landing pages de negócios locais

Três landing pages de demonstração, cada uma para um tipo de cliente que contrata site no Brasil: clínica, escritório e serviço local. As empresas são fictícias.

Cada página tem uma ferramenta que funciona de verdade, porque página bonita sem lógica qualquer modelo pronto entrega:

| Página | Negócio fictício | Ferramenta |
|---|---|---|
| [`frente-fria-climatizacao`](../frente-fria-climatizacao) | Instalação de ar-condicionado em Campinas | Calculadora de BTUs que monta o pedido de orçamento no WhatsApp |
| [`prumo-fisioterapia`](../prumo-fisioterapia) | Clínica de fisioterapia em Curitiba | "Onde dói?": toca na região do corpo e vê quem atende e os horários livres |
| [`razao-contabilidade`](../razao-contabilidade) | Contabilidade para MEI em Belo Horizonte | Simulador do limite do MEI com as regras de 2026 (limite, tolerância de 20%, DAS) |

## Como cada visual foi decidido

Nenhuma página parte de template. Cada uma pega um objeto que o cliente daquele negócio conhece de cor e constrói a página em cima dele:

- **Frente Fria**: o mapa da previsão do tempo da TV. A área atendida vira um mapa de calor por bairro, cortado por uma frente fria, e a calculadora é a "previsão para o seu cômodo".
- **Prumo**: a placa de início de trilha de parque ("você está aqui"). O tratamento é uma trilha com marcos de medição a cada 4 sessões.
- **Razão**: o comprovante da maquininha. O resultado do simulador sai impresso num cupom de papel térmico.

## Stack

HTML, CSS e JavaScript puro, com Vite para o build e fontes servidas pelo próprio site (Archivo, Schibsted Grotesk, IBM Plex). Sem framework: a página abre rápido no celular.

```bash
cd frente-fria-climatizacao   # ou prumo-fisioterapia, razao-contabilidade
npm install
npm run dev
```

## Deploy na Vercel

Cada pasta é um projeto separado na Vercel, ligado a este mesmo repositório. Em **Add New → Project**, escolha o repositório e em **Root Directory** aponte para a pasta da página. A Vercel reconhece o Vite sozinha.

## Prints

Em [`prints`](prints).
