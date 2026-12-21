// =====================================================================
//  Todo o conteúdo do portfólio fica aqui.
//  Edite este arquivo para atualizar o site; não é preciso mexer no HTML.
//  Itens marcados com "TODO" são exemplos e devem ser trocados pelos seus.
// =====================================================================

window.PORTFOLIO = {
  name: "João Gabriel",
  role: "Desenvolvedor de Software", // TODO: seu cargo / título profissional
  location: "Brasil", // TODO: cidade, estado
  tagline:
    "Construo soluções de software que automatizam processos e resolvem problemas reais.", // TODO
  about: [
    // TODO: 2 ou 3 parágrafos curtos sobre você
    "Sou desenvolvedor com foco em criar aplicações úteis, bem estruturadas e fáceis de manter. Gosto de transformar tarefas repetitivas em fluxos automatizados e de entregar produtos que gerem resultado.",
    "Atualmente estou aberto a novas oportunidades e projetos. Se você quer conversar sobre uma vaga ou uma ideia, fale comigo.",
  ],
  photo: "", // TODO: ex. "assets/foto.jpg" (deixe vazio para mostrar as iniciais)
  resume: "", // TODO: ex. "assets/curriculo.pdf" (deixe vazio para esconder o botão)

  contact: {
    email: "", // TODO: e-mail público de contato
    github: "https://github.com/gabrielpsn",
    linkedin: "", // TODO: https://www.linkedin.com/in/seu-usuario
    whatsapp: "", // TODO: ex. "5511999999999" (só números, com DDI)
  },

  skills: [
    // TODO: ajuste para as suas tecnologias
    { group: "Linguagens", items: ["JavaScript", "TypeScript", "Python"] },
    { group: "Back-end", items: ["Node.js", "APIs REST", "Bancos de dados SQL"] },
    { group: "Front-end", items: ["HTML", "CSS", "React"] },
    { group: "Ferramentas", items: ["Git", "GitHub", "Docker", "Linux"] },
  ],

  projects: [
    // TODO: troque pelos seus projetos reais
    {
      title: "Automação de WhatsApp",
      description:
        "Ferramenta para automatizar o envio e o atendimento de mensagens no WhatsApp.",
      tags: ["Node.js", "Automação"],
      repo: "", // link do repositório
      demo: "", // link da demonstração
    },
    {
      title: "Portfólio pessoal",
      description:
        "Este site: rápido, responsivo, com tema claro e escuro e conteúdo editável em um único arquivo.",
      tags: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/gabrielpsn/my_portifolio",
      demo: "",
    },
    {
      title: "Projeto exemplo",
      description: "Descreva o problema, a solução e o resultado em uma ou duas frases.",
      tags: ["Tecnologia"],
      repo: "",
      demo: "",
    },
  ],

  experience: [
    // TODO: suas experiências, da mais recente para a mais antiga
    {
      role: "Desenvolvedor",
      company: "Empresa",
      period: "2023 – atual",
      description: "Principais responsabilidades e resultados alcançados.",
    },
  ],

  education: [
    // TODO
    {
      course: "Curso / Graduação",
      school: "Instituição",
      period: "Ano – Ano",
    },
  ],
};
