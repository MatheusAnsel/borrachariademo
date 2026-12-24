// Todo o conteúdo do site fica aqui. Os valores são de exemplo: troque pelos do cliente.

export const SITE_URL = "https://example.com";

export const empresa = {
  nome: "Demo Pneus",
  razaoSocial: "Demo Pneus",
  telefoneExibicao: "(00) 00000-0000",
  telefoneLink: "tel:+5500000000000",
  whatsapp: "5500000000000",
  mensagemWhatsapp: "Olá, preciso de socorro de borracharia!",
  horario: "Todos os dias, das 8h às 18h",
  instagram: "https://www.instagram.com/",
  instagramUsuario: "@demopneus",
  google: "https://www.google.com/maps",
  notaGoogle: "5,0",
  totalAvaliacoes: 100,
} as const;

export const linkWhatsapp = (texto: string = empresa.mensagemWhatsapp) =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;

export type IconeServico = "pneu" | "furo" | "valvula" | "bateria" | "reboque" | "pesados";
export type Servico = { nome: string; descricao: string; icone: IconeServico };

export const servicos: Servico[] = [
  {
    nome: "Troca de pneu",
    icone: "pneu",
    descricao: "Colocamos o estepe ou o pneu novo onde você estiver, com o aperto certo das porcas.",
  },
  {
    nome: "Conserto de furo",
    icone: "furo",
    descricao: "Reparo do pneu furado no local, para você seguir sem precisar trocar.",
  },
  {
    nome: "Troca de válvula",
    icone: "valvula",
    descricao: "Bico da roda vazando ou quebrado? Trocamos ali mesmo.",
  },
  {
    nome: "Carga de bateria",
    icone: "bateria",
    descricao: "Carro não pega? Fazemos a carga rápida da bateria no local.",
  },
  {
    nome: "Reboque leve e pesado",
    icone: "reboque",
    descricao: "Quando não dá para resolver na hora, levamos o veículo, do carro ao caminhão.",
  },
  {
    nome: "Pesados e máquinas",
    icone: "pesados",
    descricao: "Caminhões, carretas, retroescavadeiras e guindastes, em obra ou pátio.",
  },
];

export const veiculos = "carro, moto, van, caminhão, carreta e máquina pesada";

export type Base = {
  nome: string;
  // Nome exato da ficha no Google Maps, usado para achar as avaliações dela.
  nomeNoGoogle: string;
  // Opcional: ID da ficha no Google (ChIJ...). Se ficar vazio, o build descobre pelo nome.
  placeId?: string;
  regiao: string;
  endereco: string;
  lat: number;
  lng: number;
  bairros: string[];
};

export const bases: Base[] = [
  {
    nome: "Base 1",
    nomeNoGoogle: "Demo Pneus - Base 1",
    regiao: "Região 1",
    endereco: "Rua Exemplo, 100, Bairro Exemplo, Cidade - UF, 00000-000",
    lat: -15.7939,
    lng: -47.8828,
    bairros: ["Bairro 1", "Bairro 2", "Bairro 3", "Bairro 4", "Bairro 5", "Bairro 6"],
  },
  {
    nome: "Base 2",
    nomeNoGoogle: "Demo Pneus - Base 2",
    regiao: "Região 2",
    endereco: "Rua Exemplo, 200, Bairro Exemplo, Cidade - UF, 00000-000",
    lat: -15.7939,
    lng: -47.8828,
    bairros: ["Bairro 7", "Bairro 8", "Bairro 9", "Bairro 10", "Bairro 11", "Bairro 12"],
  },
  {
    nome: "Base 3",
    nomeNoGoogle: "Demo Pneus - Base 3",
    regiao: "Região 3",
    endereco: "Rua Exemplo, 300, Bairro Exemplo, Cidade - UF, 00000-000",
    lat: -15.7939,
    lng: -47.8828,
    bairros: ["Bairro 13", "Bairro 14", "Bairro 15", "Bairro 16", "Bairro 17", "Bairro 18"],
  },
];

// Avaliações fictícias de exemplo. Troque por avaliações reais do cliente antes de publicar.
export type Avaliacao = { texto: string; autor: string; base: string };

export const avaliacoes: Avaliacao[] = [
  { texto: "Exemplo de avaliação: atendimento rápido e pneu resolvido no local.", autor: "Cliente 1", base: "Base 1" },
  { texto: "Exemplo de avaliação: chegaram no horário combinado e explicaram o serviço.", autor: "Cliente 2", base: "Base 2" },
  { texto: "Exemplo de avaliação: preço informado antes e serviço bem feito.", autor: "Cliente 3", base: "Base 3" },
];

export type Pergunta = { pergunta: string; resposta: string };

export const perguntas: Pergunta[] = [
  {
    pergunta: "Qual o horário de atendimento?",
    resposta: "Todos os dias, inclusive fim de semana, das 8h às 18h, nas três bases.",
  },
  {
    pergunta: "Quanto tempo vocês levam para chegar?",
    resposta:
      "Depende de onde você está e do trânsito. Mande sua localização pelo WhatsApp e a gente passa a previsão na hora.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Depende do serviço e da distância. Conte no WhatsApp o que aconteceu e passamos o valor antes de sair.",
  },
  {
    pergunta: "Não tenho estepe. Vocês resolvem?",
    resposta:
      "Na maioria dos casos dá para consertar o furo no local. Se o pneu não tiver conserto, explicamos as opções antes.",
  },
  {
    pergunta: "Meu bairro não está na lista. Vocês vão?",
    resposta: "Chame no WhatsApp e confirme. Muitas vezes dá para ir, dependendo do horário.",
  },
];

// Imagens de exemplo: troque pelas fotos do cliente.
export type Foto = { src: string; alt: string; legenda: string; largura: number; altura: number };

export const fotos: Foto[] = [
  { src: "/img/atendimentos/socorro.jpg", alt: "Socorro na rua (imagem de exemplo)", legenda: "Socorro na rua", largura: 1140, altura: 855 },
  { src: "/img/atendimentos/obra.jpg", alt: "Atendimento em obra (imagem de exemplo)", legenda: "Atendimento em obra", largura: 1140, altura: 640 },
  { src: "/img/atendimentos/caminhao.jpg", alt: "Caminhão (imagem de exemplo)", legenda: "Caminhão", largura: 482, altura: 520 },
  { src: "/img/atendimentos/patio.jpg", alt: "Pátio de empresa (imagem de exemplo)", legenda: "Pátio de empresa", largura: 1140, altura: 390 },
  { src: "/img/atendimentos/equipe.jpg", alt: "Nossos veículos (imagem de exemplo)", legenda: "Nossos veículos", largura: 1140, altura: 280 },
];
