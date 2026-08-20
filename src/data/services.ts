import type { ServiceCategory, Benefit, ProcessStep } from "@/types";

export const benefits: Benefit[] = [
  {
    id: "detalhe",
    title: "Cuidado em cada detalhe",
    description:
      "Trabalhamos minuciosamente em cada parte do veículo, do acabamento às áreas menos visíveis, para um resultado consistente.",
    icon: "Sparkles",
  },
  {
    id: "profissional",
    title: "Produtos e técnicas profissionais",
    description:
      "Utilizamos produtos e métodos adequados a cada tipo de superfície, evitando danos e potencializando o resultado.",
    icon: "Wrench",
  },
  {
    id: "personalizado",
    title: "Atendimento personalizado",
    description:
      "Cada veículo recebe uma avaliação individual. O serviço é planejado de acordo com a necessidade real do seu carro.",
    icon: "HeartHandshake",
  },
  {
    id: "acabamento",
    title: "Acabamento de alto padrão",
    description:
      "O foco está no acabamento final — brilho, uniformidade e sensação de renovado que você percebe ao toque e ao olhar.",
    icon: "Award",
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    id: "lavagem",
    title: "Lavagem e Detalhamento",
    icon: "Droplets",
    description:
      "Limpeza profunda e cuidadosa, da carroceria aos mínimos detalhes, para devolver o brilho e a sensação de carro cuidado.",
    services: [
      {
        id: "lavagem-detalhada",
        name: "Lavagem detalhada",
        description:
          "Limpeza minuciosa da carroceria com técnicas suaves e produtos adequados, preservando a pintura.",
      },
      {
        id: "lavagem-seco",
        name: "Lavagem a seco",
        description:
          "Alternativa que reduz o uso de água e previne riscos, ideal para manutenção entre lavagens completas.",
      },
      {
        id: "limpeza-geral",
        name: "Limpeza geral de veículos",
        description:
          "Limpeza completa integrando parte externa e interna para um resultado equilibrado em todo o veículo.",
      },
      {
        id: "aspiracao",
        name: "Aspiração",
        description:
          "Aspiração interna removendo poeira, sujeira e detritos de carpetes, bancos e cantos dohabitáculo.",
      },
      {
        id: "aspiracao-interna",
        name: "Aspiração interna de veículos",
        description:
          "Aspiração focada no interior, alcançando freios, portas e áreas de difícil acesso para uma limpeza completa.",
      },
      {
        id: "limpeza-janelas",
        name: "Limpeza de janelas",
        description:
          "Limpeza de vidros sem estrias, melhorando a visibilidade e o aspectodo veículo.",
      },
      {
        id: "limpeza-pneus-rodas",
        name: "Limpeza de pneus e rodas",
        description:
          "Remoção de sujeira, pó de freio e resíduos de rodas e pneus, devolvendo o aspecto de limpo e cuidado.",
      },
      {
        id: "lavagem-motores",
        name: "Lavagem de motores",
        description:
          "Limpeza cuidadosa do compartimento do motor com produtos adequados. Exige avaliação prévia das condições.",
      },
      {
        id: "atendimento-caminhoes",
        name: "Atendimento para caminhões",
        description:
          "Serviços de estética e limpeza adaptados às dimensões e necessidades específicas de caminhões.",
      },
    ],
  },
  {
    id: "higienizacao",
    title: "Higienização Interna",
    icon: "SprayCan",
    description:
      "Recuperação e limpeza profunda do interior do veículo, devolvendo conforto, higiene e um ar renovado ao habitáculo.",
    services: [
      {
        id: "higienizacao-interna",
        name: "Higienização interna",
        description:
          "Limpeza profunda de bancos, carpetes, painéis e teto, removendo odores e sujeira acumulada.",
      },
      {
        id: "limpeza-carpetes",
        name: "Limpeza de carpetes",
        description:
          "Extração de sujeira e manchas de carpetes e tapetes do veículo, devolvendo a aparência original.",
      },
      {
        id: "limpeza-couro-camurca",
        name: "Limpeza de couro e camurça",
        description:
          "Tratamento específico para bancos em couro e camurça, preservando a maciez e evitando ressecamento.",
      },
      {
        id: "restauracao-plasticos",
        name: "Restauração dos plásticos",
        description:
          "Recuperação de plásticos internos e externos opacificados pelo tempo, devolvendo cor e aspecto de cuidado.",
      },
    ],
  },
  {
    id: "pintura",
    title: "Pintura e Proteção",
    icon: "Paintbrush",
    description:
      "Tratamentos que devolvem brilho, profundidade e proteção à pintura, valorizando a aparência e a durabilidade do acabamento.",
    services: [
      {
        id: "polimento",
        name: "Polimento",
        description:
          "Remoção de defeitos superficiais da pintura (micro-riscos, opacidade) para devolver brilho e uniformidade.",
      },
      {
        id: "acabamento-espelhado",
        name: "Acabamento espelhado",
        description:
          "Polimento refinado que busca o máximo de reflexo e espelhamento da pintura, dentro das condições da mesma.",
      },
      {
        id: "enceramento",
        name: "Enceramento",
        description:
          "Aplicação de cera protetora que amplia o brilho e cria uma camada de proteção superficial contra sujeira e sol.",
      },
      {
        id: "protecao-pintura",
        name: "Proteção de pintura",
        description:
          "Aplicação de produtos que formam uma barreira protetora na pintura, aumentando a resistência e a durabilidade do brilho.",
      },
      {
        id: "remocao-arranhoes",
        name: "Remoção de arranhões",
        description:
          "Atenuação ou remoção de arranhões superficiais. O nível de remoção depende da profundidade de cada arranhar.",
      },
    ],
  },
  {
    id: "restauracao",
    title: "Restauração",
    icon: "Lightbulb",
    description:
      "Recuperação de componentes que envelhecem com o uso e expõem o veículo, devolvendo transparência e visibilidade.",
    services: [
      {
        id: "restauracao-farois",
        name: "Restauração de faróis",
        description:
          "Polimento e revitalização de faróis opacificados e amarelados, recuperando transparência e facho de luz.",
      },
      {
        id: "restauracao-para-brisa",
        name: "Restauração de para-brisa",
        description:
          "Polimento de vidros para remoção de marcas leves e impregnações. Trincos e rachaduras exigem avaliação especializada.",
      },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Preencha seus dados",
    description:
      "Informe nome, telefone e e-mail para avançar de forma rápida e segura.",
  },
  {
    step: 2,
    title: "Escolha o serviço",
    description:
      "Selecione uma das opções disponíveis no formulário de agendamento.",
  },
  {
    step: 3,
    title: "Converse pelo WhatsApp",
    description:
      "A mensagem é aberta no WhatsApp da Ruby com seus dados e o serviço escolhido.",
  },
  {
    step: 4,
    title: "Confirme a disponibilidade",
    description:
      "A equipe informa os horários disponíveis e orienta os próximos passos.",
  },
];
