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
  image: string;
  imageAlt: string;
}

export const services: Service[] = [
  {
    name: "Alongamento em acrílico",
    detail:
      "Estrutura longa e resistente, moldada no formato que combina com você — square, almond ou stiletto — com acabamento de alto brilho.",
    note: "O queridinho da casa",
    image: "/fotos/galeria-3.jpg",
    imageAlt: "Alongamento quadrado longo com laço de cristal",
  },
  {
    name: "Alongamento em gel",
    detail:
      "Leveza e naturalidade com a durabilidade do gel. Ideal para quem quer comprimento sem abrir mão do conforto no dia a dia.",
    note: "Efeito natural",
    image: "/fotos/galeria-2.jpg",
    imageAlt: "Almond com francesinha, flor 3D e pontos dourados",
  },
  {
    name: "Francesinha clássica",
    detail:
      "Base nude rosé e ponta branca precisa, desenhada à mão. O clássico que nunca sai de cena — limpo, elegante, atemporal.",
    note: "Assinatura AF",
    image: "/fotos/galeria-1.jpg",
    imageAlt: "Francesinha quadrada com pedrarias e pétalas 3D",
  },
  {
    name: "Nail art 3D & floral",
    detail:
      "Flores em relevo, aplicações delicadas e composições exclusivas criadas unha a unha, do rascunho ao brilho final.",
    note: "Feita à mão",
    image: "/fotos/galeria-6.jpg",
    imageAlt: "Detalhe de nail art floral 3D em francesinha almond",
  },
  {
    name: "Aplicação de pedrarias",
    detail:
      "Cristais, pérolas e detalhes dourados aplicados um a um para o ponto de luz certo — glamour na medida, sem exagero.",
    note: "Brilho sob medida",
    image: "/fotos/hero.jpg",
    imageAlt: "Alongamento almond com francesinha, flor 3D branca e detalhes dourados",
  },
  {
    name: "Manutenção",
    detail:
      "Reposição, nivelamento e renovação do brilho para manter seu alongamento impecável entre uma aplicação e outra.",
    note: "A cada 15–20 dias",
    image: "/fotos/sobre.jpg",
    imageAlt: "Francesinha preta com flor 3D branca em unhas alongadas",
  },
];

export const serviceBookingLink = (serviceName: string) =>
  whatsappCta(
    `Olá, Andressa! Tenho interesse em: ${serviceName}. Pode me passar os valores e os horários disponíveis?`
  );

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  span: "tall" | "wide" | "square";
}

export const heroImage = {
  src: "/fotos/hero.jpg",
  alt: "Alongamento almond com francesinha, flor 3D branca e detalhes dourados — trabalho de Andressa Ferreira",
};

export const aboutImage = {
  src: "/fotos/sobre.jpg",
  alt: "Francesinha preta com flor 3D branca em unhas alongadas — trabalho de Andressa Ferreira",
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/fotos/galeria-1.jpg",
    caption: "Francesinha square · pedrarias",
    alt: "Francesinha quadrada com pedrarias e pétalas 3D",
    span: "tall",
  },
  {
    src: "/fotos/galeria-2.jpg",
    caption: "Almond · flor 3D",
    alt: "Almond com francesinha, flor 3D e pontos dourados",
    span: "square",
  },
  {
    src: "/fotos/galeria-3.jpg",
    caption: "Square longo · laço de cristal",
    alt: "Alongamento quadrado longo com laço de cristal",
    span: "square",
  },
  {
    src: "/fotos/galeria-5.jpg",
    caption: "Eu Ferreira Nails · a marca",
    alt: "Arte promocional Eu Ferreira Nails em preto e pink",
    span: "wide",
  },
  {
    src: "/fotos/galeria-4.jpg",
    caption: "Pedicure · francesinha clássica",
    alt: "Pedicure com francesinha clássica",
    span: "square",
  },
  {
    src: "/fotos/galeria-6.jpg",
    caption: "Nail art floral · relevo 3D",
    alt: "Detalhe de nail art floral 3D em francesinha almond",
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
