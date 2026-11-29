export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "FAQ", href: "#faq" },
] as const;

export const footerNav = [
  ...nav,
  { label: "Contato", href: "#contato" },
] as const;

export const stats = [
  { value: "+80", label: "Projetos entregues", icon: "rocket" },
  { value: "+45", label: "Clientes atendidos", icon: "users" },
  { value: "5 anos", label: "de experiência", icon: "award" },
  { value: "98%", label: "de satisfação", icon: "thumb" },
] as const;

export const values = [
  { title: "Inovação constante", icon: "spark" },
  { title: "Compromisso com o cliente", icon: "handshake" },
  { title: "Qualidade em cada detalhe", icon: "gem" },
] as const;

export const services = [
  {
    title: "Desenvolvimento de Software",
    text: "Sistemas personalizados para a sua necessidade.",
    icon: "terminal",
  },
  {
    title: "Desenvolvimento Web",
    text: "Sites e plataformas modernas.",
    icon: "monitor",
  },
  {
    title: "Aplicativos Mobile",
    text: "Experiências nativas em Android e iOS.",
    icon: "phone",
  },
  {
    title: "Automação de Processos",
    text: "Mais produtividade para a sua empresa.",
    icon: "workflow",
  },
  {
    title: "Integrações e APIs",
    text: "Conecte seus sistemas e expanda possibilidades.",
    icon: "cloud",
  },
  {
    title: "Suporte e Manutenção",
    text: "Evolução contínua e suporte especializado.",
    icon: "headset",
  },
] as const;

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "React Native",
  "PostgreSQL",
  "Python",
  "AWS",
] as const;

export const projects = [
  {
    name: "Show Ingressos",
    segment: "Eventos",
    text: "Ingressos online para shows, festivais, teatro e esportes, com Pix, cartão e entrada por QR Code.",
    url: "https://www.showingressos.com.br/",
    host: "showingressos.com.br",
  },
  {
    name: "Clínica Guaicurus",
    segment: "Saúde",
    text: "Saúde integrada com exames laboratoriais, avaliação personalizada e harmonização facial.",
    url: "https://www.clinicaguaicurus.com.br/",
    host: "clinicaguaicurus.com.br",
  },
  {
    name: "Siens Sistemas",
    segment: "Consórcios",
    text: "Gestão de consórcios, assembleia online e autoatendimento para consorciados e parceiros.",
    url: "https://siens.com.br/",
    host: "siens.com.br",
  },
  {
    name: "Negócio Direto Café",
    segment: "Café",
    text: "Plataforma que conecta produtores e compradores de café especial, do lote à proposta.",
    url: "https://negociodiretocafe.com.br/",
    host: "negociodiretocafe.com.br",
    shots: {
      desktop: "/images/portfolio/negocio-direto-desktop.jpg",
      mobile: "/images/portfolio/negocio-direto-mobile.jpg",
    },
  },
  {
    name: "Vida Animal",
    segment: "Pet shop",
    text: "Banho, tosa, rações e cuidado para cães e gatos.",
    url: "https://st-vida-animal.vercel.app/",
    host: "st-vida-animal.vercel.app",
  },
] as const;

export const steps = [
  {
    title: "Descoberta",
    text: "Entendemos o seu negócio.",
    icon: "search",
  },
  {
    title: "Planejamento",
    text: "Definimos a melhor estratégia.",
    icon: "list",
  },
  {
    title: "Desenvolvimento",
    text: "Construímos a solução.",
    icon: "code",
  },
  {
    title: "Entrega",
    text: "Acompanhamos os resultados.",
    icon: "flag",
  },
] as const;

export const testimonials = [
  {
    quote:
      "A inDev superou nossas expectativas. Entregaram um projeto robusto, com qualidade e dentro do prazo. Uma parceria que recomendo!",
    name: "Carlos Mendes",
    role: "CEO",
    initials: "CM",
  },
  {
    quote:
      "O sistema organizou nossa operação em poucas semanas. O time entende de negócio, não só de código, e isso fez toda a diferença.",
    name: "Helena Duarte",
    role: "Diretora de operações",
    initials: "HD",
  },
  {
    quote:
      "Saímos de planilhas soltas para uma plataforma que o comercial usa todo dia. Suporte presente e evolução constante.",
    name: "Rafael Pires",
    role: "Fundador",
    initials: "RP",
  },
] as const;

export const faqs = [
  {
    question: "Quanto tempo leva para tirar um projeto do papel?",
    answer:
      "Um site institucional costuma ficar pronto em algumas semanas. Sistemas e aplicativos seguem um cronograma definido na descoberta, com entregas parciais para você acompanhar.",
  },
  {
    question: "Vocês atendem empresas de qual porte?",
    answer:
      "Trabalhamos com negócios em crescimento e operações já estabelecidas. O ponto de partida é o problema a resolver, não o tamanho do time.",
  },
  {
    question: "Como funciona o suporte depois da entrega?",
    answer:
      "Cada projeto segue com uma janela de acompanhamento. Depois disso, há planos de evolução, correções e melhorias sob medida.",
  },
  {
    question: "É possível integrar com os sistemas que já usamos?",
    answer:
      "Sim. Conectamos ERPs, CRMs, gateways de pagamento e ferramentas internas por APIs, com cuidado para não interromper a operação atual.",
  },
  {
    question: "Como o investimento é definido?",
    answer:
      "Após entender o escopo, enviamos uma proposta com etapas, prazo e valor. Nada começa sem alinhamento claro do que será entregue.",
  },
] as const;

export const contact = {
  phone: "(74) 9998-9569",
  phoneHref: "tel:+557499989569",
  email: "contato@indev.dev.br",
  emailHref: "mailto:contato@indev.dev.br",
  whatsapp: "https://wa.me/557499989569",
};
