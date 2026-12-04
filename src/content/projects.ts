export type PortfolioProject = {
  name: string;
  description: string;
  language: string;
  href: string;
  projectHref?: string;
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    name: "Portfólio Dom Bosco",
    description:
      "Projeto do workshop Seu Talento Tem Valor, com trabalhos de web design apresentados no Instituto Dom Bosco.",
    language: "HTML",
    href: "https://github.com/alexsandrofagundes/portifolio-dombosco",
    projectHref: "https://portifolio-dombosco.vercel.app/",
  },
  {
    name: "Gerador de QR Code",
    description:
      "Gera QR Codes a partir de texto ou URL, com opções de personalização, download e compartilhamento.",
    language: "HTML",
    href: "https://github.com/alexsandrofagundes/qr-code",
  },
  {
    name: "ebook-por-tras-dos-prompts",
    description: "Projeto de inteligência artificial com Pinecone, OpenAI e Python.",
    language: "Python",
    href: "https://github.com/alexsandrofagundes/ebook-por-tras-dos-prompts",
  },
  {
    name: "PyChat",
    description: "Aplicação de chat em tempo real desenvolvida com Python.",
    language: "Python",
    href: "https://github.com/alexsandrofagundes/PyChat",
  },
  {
    name: "IntensivaoJavaScript",
    description:
      "Exercícios e projetos de estudo desenvolvidos durante um intensivão de JavaScript.",
    language: "JavaScript",
    href: "https://github.com/alexsandrofagundes/IntensivaoJavaScript",
  },
  {
    name: "Chanfana OpenAPI",
    description: "Template de API REST com documentação OpenAPI.",
    language: "TypeScript",
    href: "https://github.com/alexsandrofagundes/chanfana-openapi-template",
    projectHref: "https://chanfana-openapi-template.clubemobile.workers.dev/",
  },
  {
    name: "WorkFlows Starter",
    description: "Template inicial para criação e execução de workflows.",
    language: "TypeScript",
    href: "https://github.com/alexsandrofagundes/workflows-starter-template",
    projectHref: "https://workflows-starter-template.clubemobile.workers.dev/",
  },
];
