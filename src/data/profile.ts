// ============================================================================
// [EDITAR AQUI] DADOS PESSOAIS & CONTATO DE TIAGO VIEIRA
// Este arquivo centraliza seu nome, marca, links reais e posicionamento no Hero.
// ============================================================================

export const PROFILE = {
  brand: "TV.",
  fullName: "Tiago Vieira",
  firstName: "Tiago",
  lastName: "Vieira",
  email: "tiagoferreiravieira167@gmail.com",
  location: {
    pt: "Caraguatatuba - SP, Brasil",
    en: "Caraguatatuba - SP, Brazil",
  },
  // [EDITAR AQUI] Coloque seu arquivo PDF em public/cv-tiago-vieira.pdf para habilitar o download real
  cvUrl: "#contato",
  whatsappNumber: "5512997428794",
  whatsappDisplay: "+55 (12) 99742-8794",
  socials: {
    github: "https://github.com/sapopianista",
    linkedin: "https://www.linkedin.com/in/tiagovieira167/",
    instagram:
      "https://www.instagram.com/tiagoat7?fqnt=ZjM5OHpldW1hcDBt&utm_source=qr",
    whatsapp:
      "https://wa.me/5512997428794?text=Ol%C3%A1%20Tiago!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade.",
    email: "mailto:tiagoferreiravieira167@gmail.com",
  },
  // [EDITAR AQUI] Posicionamento no Hero — fácil de trocar quando definir sua trilha principal
  hero: {
    pt: {
      greeting: "Olá! Eu sou",
      keywords: "Web • Sistemas • Tecnologia",
      roleLine1: "SOFTWARE",
      roleLine2: "DEVELOPER",
      availability: "Disponível para oportunidades em TI",
      scrollHint: "Role para explorar",
    },
    en: {
      greeting: "Hello! I am",
      keywords: "Web • Systems • Technology",
      roleLine1: "SOFTWARE",
      roleLine2: "DEVELOPER",
      availability: "Open to IT & Software opportunities",
      scrollHint: "Scroll to explore",
    },
  },
} as const;
