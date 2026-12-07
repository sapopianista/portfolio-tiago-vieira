// ============================================================================
// [EDITAR AQUI] CONTEÚDO MOCKADO DO PORTFÓLIO (PT / EN)
// Substitua os textos, experiências, projetos e tecnologias abaixo pelos seus
// dados reais sempre que quiser — o layout e o 3D se adaptam automaticamente.
// ============================================================================

import type { Locale } from "@/context/LanguageContext";

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface CareerEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  badge?: string;
  description: string;
  metrics?: { label: string; value: string }[];
  techs: string[];
  liveUrl: string;
  repoUrl: string;
  previewVariant: "dashboard" | "webapp" | "api" | "automation";
}

export interface SkillCategory {
  id: string;
  label: string;
  items: { name: string; iconKey: string }[];
}

export interface PortfolioContent {
  nav: {
    about: string;
    whatIDo: string;
    career: string;
    projects: string;
    contact: string;
    cv: string;
    copied: string;
  };
  about: {
    eyebrow: string;
    paragraphs: string[];
    badges: { label: string; detail: string }[];
    mockNote: string;
  };
  whatIDo: {
    headingLine1: string;
    headingHighlight: string;
    descriptionLabel: string;
    skillsLabel: string;
    pillars: ServicePillar[];
  };
  career: {
    headingPart1: string;
    headingHighlight: string;
    experiences: CareerEntry[];
    educationHeading: string;
    education: EducationEntry[];
  };
  projects: {
    headingPart1: string;
    headingHighlight: string;
    scrollHint: string;
    technologiesLabel: string;
    viewLive: string;
    viewCode: string;
    items: ProjectItem[];
  };
  skills: {
    heading: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  contact: {
    heading: string;
    emailLabel: string;
    locationLabel: string;
    whatsappLabel: string;
    socialLabel: string;
    copyEmail: string;
    copiedEmail: string;
    developedBy: string;
    availabilityNote: string;
  };
}

export const CONTENT: Record<Locale, PortfolioContent> = {
  pt: {
    nav: {
      about: "SOBRE",
      whatIDo: "O QUE EU FAÇO",
      career: "CARREIRA",
      projects: "PROJETOS",
      contact: "CONTATO",
      cv: "CV",
      copied: "E-mail copiado!",
    },
    about: {
      eyebrow: "Sobre mim",
      // [EDITAR AQUI] Substitua pela sua história real, faculdade/cursos e objetivos
      paragraphs: [
        "Sou profissional em transição e inserção na área de Tecnologia da Informação, com foco em construir aplicações web modernas, sistemas organizados e soluções práticas para problemas reais.",
        "Tenho perfil analítico, curiosidade técnica e facilidade para aprender novas stacks rapidamente — atuando tanto na construção de interfaces limpas quanto na lógica de back-end, bancos de dados e automação de rotinas.",
        "Hoje desenvolvo projetos práticos para consolidar boas práticas de engenharia de software e busco minha oportunidade em TI (Estágio, Trainee ou Desenvolvedor Júnior) para gerar impacto em equipe.",
      ],
      badges: [
        { label: "Foco em TI", detail: "Estágio / Trainee / Júnior" },
        { label: "Caraguatatuba - SP", detail: "Remoto, Híbrido ou Presencial" },
      ],
      mockNote: "Estrutura editável em src/data/content.ts",
    },
    whatIDo: {
      headingLine1: "O QUE",
      headingHighlight: "EU FAÇO",
      descriptionLabel: "Descrição",
      skillsLabel: "Skills & Ferramentas",
      // [EDITAR AQUI] Ajuste os 3 pilares conforme as áreas em que você mais se destaca
      pillars: [
        {
          id: "web",
          title: "DESENVOLVIMENTO WEB & UI",
          description:
            "Criação de interfaces responsivas, acessíveis e rápidas com foco em clareza visual, componentização limpa e boa experiência do usuário em desktop e mobile.",
          skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
          ],
        },
        {
          id: "backend",
          title: "BACK-END, APIS & DADOS",
          description:
            "Estruturação de regras de negócio, APIs REST, modelagem de bancos de dados relacionais e integração entre sistemas com organização e confiabilidade.",
          skills: [
            "Node.js",
            "Python",
            "SQL",
            "PostgreSQL",
            "REST APIs",
            "Prisma / ORM",
          ],
        },
        {
          id: "tools",
          title: "AUTOMAÇÃO, CLOUD & BOAS PRÁTICAS",
          description:
            "Versionamento de código, organização de ambientes de desenvolvimento, automação de tarefas repetitivas e publicação contínua em nuvem.",
          skills: ["Git", "GitHub", "Linux", "Docker", "Vercel", "VS Code"],
        },
      ],
    },
    career: {
      headingPart1: "Minha carreira &",
      headingHighlight: "experiência",
      // [EDITAR AQUI] Adicione suas experiências profissionais, projetos voluntários ou freelas
      experiences: [
        {
          id: "exp-1",
          role: "Desenvolvedor de Projetos Pessoais",
          company: "Portfólio & Estudos Práticos",
          period: "2025 até hoje",
          description:
            "Desenvolvimento de aplicações full stack de ponta a ponta, desde a prototipação da interface até a modelagem de dados, autenticação e deploy em produção.",
          highlights: ["Clean Code", "Git Flow", "Deploy Contínuo"],
        },
        {
          id: "exp-2",
          role: "Suporte Técnico & Rotinas Digitais",
          company: "Empresa / Experiência Anterior (Mock)",
          period: "2024 a 2025",
          description:
            "Atuação com organização de dados, resolução de problemas operacionais, atendimento a usuários e melhoria de processos com planilhas e automações.",
          highlights: ["Resolução de Problemas", "Organização", "Trabalho em Equipe"],
        },
      ],
      educationHeading: "FORMAÇÃO ACADÊMICA & CURSOS",
      // [EDITAR AQUI] Coloque sua graduação, curso técnico ou certificações reais
      education: [
        {
          id: "edu-1",
          degree: "Graduação / Curso Técnico em Tecnologia da Informação (Mock)",
          institution: "Instituição de Ensino",
          period: "2024 – 2027",
          highlights: [
            "Foco em Engenharia de Software, Estruturas de Dados, Banco de Dados e Desenvolvimento Web.",
            "Espaço reservado para projetos acadêmicos, certificações (AWS, Google, Alura, DIO) ou premiações.",
          ],
        },
      ],
    },
    projects: {
      headingPart1: "Meus",
      headingHighlight: "Projetos",
      scrollHint: "Role para explorar os projetos",
      technologiesLabel: "TECNOLOGIAS",
      viewLive: "Ver Demo",
      viewCode: "GitHub",
      // [EDITAR AQUI] Substitua pelos seus projetos reais e links do seu GitHub (sapopianista)
      items: [
        {
          id: "proj-1",
          index: "01",
          title: "TaskFlow Studio",
          category: "Web App • Produtividade",
          badge: "Projeto em Destaque",
          description:
            "Aplicação web para organização de tarefas e sprints com quadro Kanban interativo, filtros rápidos, tema escuro e persistência de dados.",
          metrics: [
            { label: "Interface", value: "Responsiva" },
            { label: "Arquitetura", value: "Modular" },
          ],
          techs: ["TypeScript", "React", "Next.js", "Tailwind"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "dashboard",
        },
        {
          id: "proj-2",
          index: "02",
          title: "FinTrack Lite",
          category: "Full Stack • Finanças Pessoais",
          badge: "CRUD + Auth",
          description:
            "Sistema de controle financeiro com categorização de receitas e despesas, gráficos mensais e exportação de relatórios para CSV.",
          metrics: [
            { label: "API", value: "REST" },
            { label: "Banco", value: "PostgreSQL" },
          ],
          techs: ["TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "webapp",
        },
        {
          id: "proj-3",
          index: "03",
          title: "CoreAPI Starter",
          category: "Back-end • Arquitetura de APIs",
          badge: "Open Source",
          description:
            "API REST estruturada com autenticação JWT, validação de payloads, documentação interativa e containerização pronta para deploy.",
          metrics: [
            { label: "Container", value: "Docker" },
            { label: "Testes", value: "Automatizados" },
          ],
          techs: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "api",
        },
        {
          id: "proj-4",
          index: "04",
          title: "DataPulse CLI",
          category: "Automação • Scripts & Dados",
          badge: "Python Tool",
          description:
            "Ferramenta de linha de comando em Python para limpeza automática de planilhas, padronização de dados e geração de resumos operacionais.",
          metrics: [
            { label: "Automação", value: "CLI" },
            { label: "Formato", value: "CSV / JSON" },
          ],
          techs: ["Python", "SQL", "Git", "Linux"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "automation",
        },
      ],
    },
    skills: {
      heading: "MINHAS TECNOLOGIAS",
      subtitle: "Stack & ferramentas",
      // [EDITAR AQUI] Remova ou adicione tecnologias conforme o seu domínio atual
      categories: [
        {
          id: "languages",
          label: "LINGUAGENS",
          items: [
            { name: "JavaScript", iconKey: "js" },
            { name: "TypeScript", iconKey: "ts" },
            { name: "Python", iconKey: "python" },
            { name: "SQL", iconKey: "sql" },
            { name: "HTML5", iconKey: "html" },
            { name: "CSS3", iconKey: "css" },
          ],
        },
        {
          id: "frontend",
          label: "FRONT-END & UI",
          items: [
            { name: "React", iconKey: "react" },
            { name: "Next.js", iconKey: "nextjs" },
            { name: "Tailwind CSS", iconKey: "tailwind" },
            { name: "Vite", iconKey: "vite" },
            { name: "Three.js", iconKey: "threejs" },
            { name: "Figma", iconKey: "figma" },
          ],
        },
        {
          id: "backend",
          label: "BACK-END & DADOS",
          items: [
            { name: "Node.js", iconKey: "nodejs" },
            { name: "PostgreSQL", iconKey: "postgres" },
            { name: "MySQL", iconKey: "mysql" },
            { name: "REST APIs", iconKey: "api" },
          ],
        },
        {
          id: "devops",
          label: "FERRAMENTAS & DEVOPS",
          items: [
            { name: "Git", iconKey: "git" },
            { name: "GitHub", iconKey: "github" },
            { name: "Docker", iconKey: "docker" },
            { name: "Linux", iconKey: "linux" },
            { name: "Vercel", iconKey: "vercel" },
            { name: "VS Code", iconKey: "vscode" },
          ],
        },
      ],
    },
    contact: {
      heading: "CONTATO",
      emailLabel: "E-MAIL",
      locationLabel: "LOCALIZAÇÃO",
      whatsappLabel: "WHATSAPP",
      socialLabel: "SOCIAL",
      copyEmail: "Copiar e-mail",
      copiedEmail: "Copiado!",
      developedBy: "Desenvolvido por",
      availabilityNote: "Aberto a oportunidades de Estágio, Trainee e Júnior em TI.",
    },
  },
  en: {
    nav: {
      about: "ABOUT",
      whatIDo: "WHAT I DO",
      career: "CAREER",
      projects: "PROJECTS",
      contact: "CONTACT",
      cv: "RESUME",
      copied: "Email copied!",
    },
    about: {
      eyebrow: "About me",
      paragraphs: [
        "I am an aspiring IT and Software Development professional focused on building modern web applications, clean systems, and practical solutions for real-world problems.",
        "With an analytical mindset and strong curiosity, I learn new stacks quickly — working comfortably across responsive interfaces, back-end logic, relational databases, and workflow automation.",
        "I am currently building hands-on projects to sharpen my software engineering fundamentals and seeking my entry opportunity in tech (Internship, Trainee, or Junior Developer) to grow and contribute to a great team.",
      ],
      badges: [
        { label: "IT Focus", detail: "Internship / Trainee / Junior" },
        { label: "Caraguatatuba - SP", detail: "Remote, Hybrid or On-site" },
      ],
      mockNote: "Editable mock content in src/data/content.ts",
    },
    whatIDo: {
      headingLine1: "WHAT",
      headingHighlight: "I DO",
      descriptionLabel: "Description",
      skillsLabel: "Skills & Tools",
      pillars: [
        {
          id: "web",
          title: "WEB DEVELOPMENT & UI",
          description:
            "Building responsive, accessible, and fast interfaces with visual clarity, clean component architecture, and great user experience across desktop and mobile.",
          skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
          ],
        },
        {
          id: "backend",
          title: "BACK-END, APIS & DATA",
          description:
            "Designing business rules, RESTful APIs, relational database schemas, and reliable integrations between services.",
          skills: [
            "Node.js",
            "Python",
            "SQL",
            "PostgreSQL",
            "REST APIs",
            "Prisma / ORM",
          ],
        },
        {
          id: "tools",
          title: "AUTOMATION, CLOUD & WORKFLOW",
          description:
            "Version control, clean development environments, automating repetitive operational tasks, and continuous cloud deployments.",
          skills: ["Git", "GitHub", "Linux", "Docker", "Vercel", "VS Code"],
        },
      ],
    },
    career: {
      headingPart1: "My career &",
      headingHighlight: "experience",
      experiences: [
        {
          id: "exp-1",
          role: "Personal & Open Projects Developer",
          company: "Portfolio & Hands-on Practice",
          period: "2025 to present",
          description:
            "End-to-end development of full-stack web applications, covering UI prototyping, database modeling, authentication, and cloud deployment.",
          highlights: ["Clean Code", "Git Flow", "Continuous Deploy"],
        },
        {
          id: "exp-2",
          role: "Technical Support & Digital Operations",
          company: "Previous Experience (Mock)",
          period: "2024 to 2025",
          description:
            "Hands-on troubleshooting, data organization, user support, and process improvements using spreadsheets and lightweight automations.",
          highlights: ["Problem Solving", "Organization", "Teamwork"],
        },
      ],
      educationHeading: "EDUCATION & CERTIFICATIONS",
      education: [
        {
          id: "edu-1",
          degree: "Degree / Technical Program in Information Technology (Mock)",
          institution: "Educational Institution",
          period: "2024 – 2027",
          highlights: [
            "Focused on Software Engineering, Data Structures, Databases, and Web Development.",
            "Placeholder for academic projects, cloud/dev certifications, or hackathon awards.",
          ],
        },
      ],
    },
    projects: {
      headingPart1: "My",
      headingHighlight: "Projects",
      scrollHint: "Scroll to explore projects",
      technologiesLabel: "TECHNOLOGIES",
      viewLive: "Live Demo",
      viewCode: "GitHub",
      items: [
        {
          id: "proj-1",
          index: "01",
          title: "TaskFlow Studio",
          category: "Web App • Productivity",
          badge: "Featured Project",
          description:
            "Web app for organizing tasks and sprints with an interactive Kanban board, instant filters, dark theme, and state persistence.",
          metrics: [
            { label: "Interface", value: "Responsive" },
            { label: "Architecture", value: "Modular" },
          ],
          techs: ["TypeScript", "React", "Next.js", "Tailwind"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "dashboard",
        },
        {
          id: "proj-2",
          index: "02",
          title: "FinTrack Lite",
          category: "Full Stack • Personal Finance",
          badge: "CRUD + Auth",
          description:
            "Personal finance tracker featuring income/expense categorization, monthly visual summaries, and CSV report export.",
          metrics: [
            { label: "API", value: "REST" },
            { label: "Database", value: "PostgreSQL" },
          ],
          techs: ["TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "webapp",
        },
        {
          id: "proj-3",
          index: "03",
          title: "CoreAPI Starter",
          category: "Back-end • API Architecture",
          badge: "Open Source",
          description:
            "Structured REST API template with JWT authentication, schema validation, interactive docs, and Dockerized deployment setup.",
          metrics: [
            { label: "Container", value: "Docker" },
            { label: "Testing", value: "Automated" },
          ],
          techs: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "api",
        },
        {
          id: "proj-4",
          index: "04",
          title: "DataPulse CLI",
          category: "Automation • Scripts & Data",
          badge: "Python Tool",
          description:
            "Python CLI utility for automated spreadsheet cleanup, schema normalization, and operational summary generation.",
          metrics: [
            { label: "Workflow", value: "CLI" },
            { label: "Formats", value: "CSV / JSON" },
          ],
          techs: ["Python", "SQL", "Git", "Linux"],
          liveUrl: "https://github.com/sapopianista",
          repoUrl: "https://github.com/sapopianista",
          previewVariant: "automation",
        },
      ],
    },
    skills: {
      heading: "MY TECHNOLOGIES",
      subtitle: "Stack & tools",
      categories: [
        {
          id: "languages",
          label: "LANGUAGES",
          items: [
            { name: "JavaScript", iconKey: "js" },
            { name: "TypeScript", iconKey: "ts" },
            { name: "Python", iconKey: "python" },
            { name: "SQL", iconKey: "sql" },
            { name: "HTML5", iconKey: "html" },
            { name: "CSS3", iconKey: "css" },
          ],
        },
        {
          id: "frontend",
          label: "FRONT-END & UI",
          items: [
            { name: "React", iconKey: "react" },
            { name: "Next.js", iconKey: "nextjs" },
            { name: "Tailwind CSS", iconKey: "tailwind" },
            { name: "Vite", iconKey: "vite" },
            { name: "Three.js", iconKey: "threejs" },
            { name: "Figma", iconKey: "figma" },
          ],
        },
        {
          id: "backend",
          label: "BACK-END & DATA",
          items: [
            { name: "Node.js", iconKey: "nodejs" },
            { name: "PostgreSQL", iconKey: "postgres" },
            { name: "MySQL", iconKey: "mysql" },
            { name: "REST APIs", iconKey: "api" },
          ],
        },
        {
          id: "devops",
          label: "TOOLS & DEVOPS",
          items: [
            { name: "Git", iconKey: "git" },
            { name: "GitHub", iconKey: "github" },
            { name: "Docker", iconKey: "docker" },
            { name: "Linux", iconKey: "linux" },
            { name: "Vercel", iconKey: "vercel" },
            { name: "VS Code", iconKey: "vscode" },
          ],
        },
      ],
    },
    contact: {
      heading: "CONTACT",
      emailLabel: "EMAIL",
      locationLabel: "LOCATION",
      whatsappLabel: "WHATSAPP",
      socialLabel: "SOCIAL",
      copyEmail: "Copy email",
      copiedEmail: "Copied!",
      developedBy: "Developed by",
      availabilityNote: "Open to Internship, Trainee & Junior IT opportunities.",
    },
  },
};
