export const site = {
  name: "Andressa Ferreira",
  monogram: "AF",
  role: "Nail Designer",
  city: "Niterói · RJ",
  tagline: "Seu momento de beleza começa nas suas mãos",
  whatsapp: "https://wa.me/5521986370769",
  whatsappDisplay: "(21) 98637-0769",
  instagram: "https://www.instagram.com/euferreiranails",
  instagramHandle: "@euferreiranails",
  followers: "655",
} as const;

export const whatsappCta = (message: string) =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const defaultBookingLink = whatsappCta(
  "Olá, Andressa! Quero agendar um horário. Pode me passar os valores e a disponibilidade?"
);

export interface Service {
  name: string;
  detail: string;
  note: string;
}

export const services: Service[] = [
  {
    name: "Alongamento em acrílico",
    detail:
      "Estrutura longa e resistente, moldada no formato que combina com você — square, almond ou stiletto — com acabamento de alto brilho.",
    note: "O queridinho da casa",
  },
  {
    name: "Alongamento em gel",
    detail:
      "Leveza e naturalidade com a durabilidade do gel. Ideal para quem quer comprimento sem abrir mão do conforto no dia a dia.",
    note: "Efeito natural",
  },
  {
    name: "Francesinha clássica",
    detail:
      "Base nude rosé e ponta branca precisa, desenhada à mão. O clássico que nunca sai de cena — limpo, elegante, atemporal.",
    note: "Assinatura AF",
  },
  {
    name: "Nail art 3D & floral",
    detail:
      "Flores em relevo, aplicações delicadas e composições exclusivas criadas unha a unha, do rascunho ao brilho final.",
    note: "Feita à mão",
  },
  {
    name: "Aplicação de pedrarias",
    detail:
      "Cristais, pérolas e detalhes dourados aplicados um a um para o ponto de luz certo — glamour na medida, sem exagero.",
    note: "Brilho sob medida",
  },
  {
    name: "Manutenção",
    detail:
      "Reposição, nivelamento e renovação do brilho para manter seu alongamento impecável entre uma aplicação e outra.",
    note: "A cada 15–20 dias",
  },
];

export const serviceBookingLink = (serviceName: string) =>
  whatsappCta(
    `Olá, Andressa! Tenho interesse em: ${serviceName}. Pode me passar os valores e os horários disponíveis?`
  );

export interface GalleryImage {
  src: string;
  alt: string;
  span: "tall" | "wide" | "square";
}

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const heroImage = {
  src: u("1610992015732-2449b76344bc", 1400),
  alt: "Mãos com unhas alongadas e esmaltação delicada em tons de rosa",
};

export const aboutImage = {
  src: u("1600948836101-f9ffda59d250", 1200),
  alt: "Ambiente de salão de beleza elegante",
};

export const galleryImages: GalleryImage[] = [
  {
    src: u("1519014816548-bf5fe059798b"),
    alt: "Unhas rosé com acabamento brilhante",
    span: "tall",
  },
  {
    src: u("1604654894610-df63bc536371"),
    alt: "Esmaltação vermelha clássica em unhas alongadas",
    span: "square",
  },
  {
    src: u("1607779097040-26e80aa78e66"),
    alt: "Detalhe de manicure em andamento",
    span: "square",
  },
  {
    src: u("1632345031435-8727f6897d53"),
    alt: "Close de unhas decoradas em salão",
    span: "wide",
  },
  {
    src: u("1457972729786-0411a3b2b626"),
    alt: "Mãos delicadas com unhas bem cuidadas",
    span: "square",
  },
  {
    src: u("1522337660859-02fbefca4702"),
    alt: "Ritual de beleza em salão premium",
    span: "tall",
  },
];

export const marqueeWords = [
  "Francesinha",
  "Nail Art 3D",
  "Acrílico",
  "Pedrarias",
  "Alongamento em Gel",
  "Floral",
  "Alto Brilho",
];

export const whyBook = [
  {
    title: "Atendimento personalizado",
    text: "Cada cliente é atendida individualmente, com tempo reservado só para ela — sem pressa e sem fila de espera.",
  },
  {
    title: "Acabamento premium",
    text: "Produtos profissionais, técnica apurada e olho obsessivo pelo detalhe: cutícula limpa, simetria e brilho espelhado.",
  },
  {
    title: "Em Niterói, pertinho de você",
    text: "Atendimento em Niterói/RJ com agendamento pelo WhatsApp. Você escolhe o melhor dia e horário e chega com tudo reservado.",
  },
];
