import React, { createContext, useContext, useState } from "react";

export const translations = {
  pt: {
    nav: {
      links: [
        { label: "Início", href: "#inicio" },
        { label: "Serviços", href: "#servicos" },
        { label: "Soluções", href: "#solucoes" },
        { label: "Demonstrações", href: "#demonstracoes" },
        { label: "Como Funciona", href: "#como-funciona" },
        { label: "Sobre Nós", href: "#sobre" },
        { label: "FAQ", href: "#faq" },
      ],
      cta: "Falar no WhatsApp",
    },
    waMessages: {
      nav: "Olá AngoAPPS! Vi o vosso site e gostaria de saber mais sobre os serviços.",
      quote: "Olá AngoAPPS! Gostaria de solicitar um orçamento para o meu projeto.",
      floating: "Olá AngoAPPS! Gostaria de saber mais sobre os vossos serviços.",
      start: "Olá AngoAPPS! Quero começar o meu projeto. Podemos conversar?",
      service: (s) => `Olá AngoAPPS! Tenho interesse no serviço de ${s}. Gostaria de saber mais.`,
      demo: (n) => `Olá AngoAPPS! Gostei do modelo de ${n} e gostaria de criar uma solução para o meu negócio.`,
    },
    hero: {
      badge: "Soluções Digitais • Angola",
      title: ["Transformamos ideias", "em soluções", "digitais."],
      subtitle: "Criamos websites, aplicativos e plataformas digitais profissionais para empresas, empreendedores e instituições em Angola.",
      primary: "Solicitar orçamento",
      secondary: "Ver nossas soluções",
      note: "Você tem uma ideia ou negócio. Nós transformamos isso numa solução digital profissional.",
    },
    values: {
      title: "O que construímos",
      items: [
        { title: "Websites profissionais", desc: "Sites modernos, rápidos e adaptados à sua marca." },
        { title: "Aplicativos móveis", desc: "Apps Android e iOS pensados para o seu negócio." },
        { title: "Plataformas digitais", desc: "Sistemas sob medida para gerir e crescer." },
        { title: "Soluções personalizadas", desc: "Tem uma ideia única? Nós desenvolvemos." },
      ],
    },
    services: {
      label: "Serviços",
      title: "Do seu negócio para o digital.",
      subtitle: "Escolhemos a solução certa para cada objetivo. Simples, profissional e feito para o mercado angolano.",
      cta: "Quero este serviço",
      items: [
        {
          name: "Websites Profissionais",
          desc: "Websites profissionais para:",
          list: ["Empresas", "Restaurantes", "Hotéis", "Escolas", "Imobiliárias", "Marcas pessoais", "Serviços", "Lojas online"],
        },
        {
          name: "Aplicativos Móveis",
          desc: "Aplicativos móveis personalizados para:",
          list: ["Negócios", "Delivery", "Reservas", "Educação", "Serviços", "Comunidades", "Eventos", "Plataformas comerciais"],
        },
        {
          name: "Plataformas Digitais",
          desc: "Plataformas digitais personalizadas para:",
          list: ["Imobiliárias", "Rent-a-Car", "Escolas", "Sistemas de reserva", "Gestão de negócios", "Portais de clientes", "Marketplaces"],
        },
        {
          name: "Soluções Personalizadas",
          desc: "Tem uma ideia única? A AngoAPPS analisa o seu projeto e cria uma solução digital totalmente à medida das suas necessidades.",
          list: [],
        },
      ],
    },
    demos: {
      label: "Demonstrações",
      title: "Veja o que podemos criar para o seu negócio.",
      subtitle: "Exemplos de soluções digitais por área. Todos os negócios abaixo são fictícios e servem apenas como demonstração.",
      demoTag: "Demonstração fictícia",
      preview: "Ver demonstração",
      dialog: {
        features: "Funcionalidades",
        liked: "Gostou deste modelo?",
        likedDesc: "Podemos criar uma solução personalizada para o seu negócio.",
        cta: "Quero criar o meu",
        demoBtn: "Reservar agora",
      },
    },
    how: {
      label: "Como Funciona",
      title: "Do primeiro contacto à entrega.",
      steps: [
        { n: "01", title: "Conte-nos a sua ideia", desc: "Fale connosco no WhatsApp e explique o que precisa. Sem compromisso." },
        { n: "02", title: "Analisamos o seu projeto", desc: "Estudamos o seu objetivo e propomos a melhor solução digital." },
        { n: "03", title: "Criamos a sua solução", desc: "Desenhamos e desenvolvemos o seu website, app ou plataforma." },
        { n: "04", title: "Entregamos e acompanhamos", desc: "Colocamos tudo a funcionar e continuamos ao seu lado." },
      ],
      cta: "Começar meu projeto",
    },
    why: {
      label: "Por que a AngoAPPS",
      title: "Por que escolher a AngoAPPS?",
      items: [
        "Soluções pensadas para o seu negócio",
        "Design profissional",
        "Experiência mobile-first",
        "Atendimento personalizado",
        "Soluções adaptadas ao mercado angolano",
        "Foco em resultados",
        "Tecnologia moderna",
        "Acompanhamento do projeto",
      ],
    },
    about: {
      label: "Sobre Nós",
      title: "Somos a AngoAPPS.",
      p1: "A AngoAPPS nasceu com uma missão simples: ajudar empresas, empreendedores e instituições em Angola a transformar as suas ideias e negócios em experiências digitais modernas.",
      p2: "Mais do que criar websites e aplicativos, queremos criar ferramentas digitais que ajudem os nossos clientes a apresentar melhor os seus negócios, conquistar clientes e crescer.",
    },
    quote: {
      label: "Orçamento",
      title: "Tem um projeto em mente?",
      subtitle: "Conte-nos o que precisa. Vamos analisar a sua ideia e encontrar a melhor solução digital para o seu negócio.",
      fields: {
        name: "Nome",
        company: "Empresa",
        phone: "Telefone / WhatsApp",
        email: "Email",
        type: "Tipo de projeto",
        typePlaceholder: "Selecione o tipo de projeto",
        message: "Mensagem",
        messagePlaceholder: "Descreva a sua ideia ou projeto...",
      },
      types: ["Website", "Aplicativo", "Plataforma digital", "Loja online", "Sistema de reservas", "Outro"],
      submit: "Solicitar orçamento",
      direct: "Prefiro falar diretamente no WhatsApp",
      required: "Por favor, preencha o seu nome.",
      waHeader: "Olá AngoAPPS! Gostaria de solicitar um orçamento.",
      labels: { name: "Nome", company: "Empresa", phone: "Telefone", email: "Email", type: "Tipo de projeto", message: "Mensagem" },
    },
    faq: {
      label: "FAQ",
      title: "Perguntas frequentes",
      items: [
        { q: "Quanto custa criar um website?", a: "O valor depende do tipo de site, das funcionalidades e do design pretendido. Após entender a sua ideia, apresentamos um orçamento claro e adaptado ao seu projeto." },
        { q: "Quanto custa criar um aplicativo?", a: "Cada aplicativo é único. O preço varia conforme as funcionalidades e a complexidade. Fale connosco e preparamos uma proposta personalizada." },
        { q: "Quanto tempo demora um projeto?", a: "O prazo depende do tamanho e das funcionalidades. Definimos sempre um cronograma realista consigo antes de começar." },
        { q: "A AngoAPPS trabalha apenas em Luanda?", a: "Não. Trabalhamos com clientes em todo o país e o processo pode ser feito à distância, com acompanhamento contínuo." },
        { q: "Vocês criam soluções personalizadas?", a: "Sim. Analisamos a sua ideia e desenvolvemos uma solução digital totalmente à medida das suas necessidades." },
        { q: "Posso apresentar apenas uma ideia e vocês desenvolvem?", a: "Sim. Basta partilhar a sua ideia connosco. Ajudamos a estruturar, planear e transformar em algo real." },
        { q: "É possível criar um aplicativo para a minha empresa?", a: "Sim. Criamos aplicativos para empresas de diferentes áreas, adaptados ao seu negócio e aos seus clientes." },
      ],
    },
    finalCta: {
      title: "Pronto para levar o seu negócio para o digital?",
      subtitle: "Fale com a AngoAPPS e conte-nos a sua ideia.",
      whatsapp: "Falar no WhatsApp",
      quote: "Solicitar orçamento",
    },
    footer: {
      tagline: "Transformamos ideias em soluções digitais.",
      nav: "Navegação",
      contact: "Contacto",
      links: [
        { label: "Início", href: "#inicio" },
        { label: "Serviços", href: "#servicos" },
        { label: "Soluções", href: "#solucoes" },
        { label: "Demonstrações", href: "#demonstracoes" },
        { label: "Sobre Nós", href: "#sobre" },
        { label: "FAQ", href: "#faq" },
        { label: "Contacto", href: "#orcamento" },
      ],
      rights: "© 2026 AngoAPPS. Todos os direitos reservados.",
    },
  },

  en: {
    nav: {
      links: [
        { label: "Home", href: "#inicio" },
        { label: "Services", href: "#servicos" },
        { label: "Solutions", href: "#solucoes" },
        { label: "Demos", href: "#demonstracoes" },
        { label: "How It Works", href: "#como-funciona" },
        { label: "About", href: "#sobre" },
        { label: "FAQ", href: "#faq" },
      ],
      cta: "Chat on WhatsApp",
    },
    waMessages: {
      nav: "Hello AngoAPPS! I saw your website and would like to know more about your services.",
      quote: "Hello AngoAPPS! I'd like to request a quote for my project.",
      floating: "Hello AngoAPPS! I'd like to know more about your services.",
      start: "Hello AngoAPPS! I want to start my project. Can we talk?",
      service: (s) => `Hello AngoAPPS! I'm interested in your ${s} service. I'd like to know more.`,
      demo: (n) => `Hello AngoAPPS! I liked the ${n} model and would like to create a solution for my business.`,
    },
    hero: {
      badge: "Digital Solutions • Angola",
      title: ["We turn ideas", "into digital", "solutions."],
      subtitle: "We build professional websites, mobile apps and digital platforms for companies, entrepreneurs and institutions in Angola.",
      primary: "Request a quote",
      secondary: "See our solutions",
      note: "You have an idea or a business. We turn it into a professional digital solution.",
    },
    values: {
      title: "What we build",
      items: [
        { title: "Professional websites", desc: "Modern, fast sites tailored to your brand." },
        { title: "Mobile apps", desc: "Android & iOS apps built for your business." },
        { title: "Digital platforms", desc: "Custom systems to manage and grow." },
        { title: "Custom solutions", desc: "Got a unique idea? We build it." },
      ],
    },
    services: {
      label: "Services",
      title: "From your business to digital.",
      subtitle: "We pick the right solution for each goal. Simple, professional and made for the Angolan market.",
      cta: "I want this service",
      items: [
        {
          name: "Professional Websites",
          desc: "Professional websites for:",
          list: ["Companies", "Restaurants", "Hotels", "Schools", "Real estate", "Personal brands", "Services", "Online stores"],
        },
        {
          name: "Mobile Apps",
          desc: "Custom mobile apps for:",
          list: ["Businesses", "Delivery", "Reservations", "Education", "Services", "Communities", "Events", "Commercial platforms"],
        },
        {
          name: "Digital Platforms",
          desc: "Custom digital platforms for:",
          list: ["Real estate", "Rent-a-Car", "Schools", "Booking systems", "Business management", "Customer portals", "Marketplaces"],
        },
        {
          name: "Custom Solutions",
          desc: "Got a unique idea? AngoAPPS analyses your project and creates a fully tailored digital solution for your needs.",
          list: [],
        },
      ],
    },
    demos: {
      label: "Demos",
      title: "See what we can create for your business.",
      subtitle: "Examples of digital solutions by industry. All businesses below are fictional and shown for demonstration only.",
      demoTag: "Fictional demo",
      preview: "View demo",
      dialog: {
        features: "Features",
        liked: "Like this model?",
        likedDesc: "We can create a custom solution for your business.",
        cta: "I want mine",
        demoBtn: "Book now",
      },
    },
    how: {
      label: "How It Works",
      title: "From first contact to delivery.",
      steps: [
        { n: "01", title: "Tell us your idea", desc: "Reach out on WhatsApp and explain what you need. No commitment." },
        { n: "02", title: "We analyse your project", desc: "We study your goal and propose the best digital solution." },
        { n: "03", title: "We build your solution", desc: "We design and develop your website, app or platform." },
        { n: "04", title: "We deliver & support", desc: "We get everything live and stay by your side." },
      ],
      cta: "Start my project",
    },
    why: {
      label: "Why AngoAPPS",
      title: "Why choose AngoAPPS?",
      items: [
        "Solutions designed for your business",
        "Professional design",
        "Mobile-first experience",
        "Personalised support",
        "Solutions adapted to the Angolan market",
        "Focus on results",
        "Modern technology",
        "Ongoing project support",
      ],
    },
    about: {
      label: "About",
      title: "We are AngoAPPS.",
      p1: "AngoAPPS was born with a simple mission: to help companies, entrepreneurs and institutions in Angola turn their ideas and businesses into modern digital experiences.",
      p2: "More than building websites and apps, we want to create digital tools that help our clients present their businesses better, win customers and grow.",
    },
    quote: {
      label: "Quote",
      title: "Have a project in mind?",
      subtitle: "Tell us what you need. We'll analyse your idea and find the best digital solution for your business.",
      fields: {
        name: "Name",
        company: "Company",
        phone: "Phone / WhatsApp",
        email: "Email",
        type: "Project type",
        typePlaceholder: "Select the project type",
        message: "Message",
        messagePlaceholder: "Describe your idea or project...",
      },
      types: ["Website", "Mobile app", "Digital platform", "Online store", "Booking system", "Other"],
      submit: "Request a quote",
      direct: "I'd rather talk directly on WhatsApp",
      required: "Please enter your name.",
      waHeader: "Hello AngoAPPS! I'd like to request a quote.",
      labels: { name: "Name", company: "Company", phone: "Phone", email: "Email", type: "Project type", message: "Message" },
    },
    faq: {
      label: "FAQ",
      title: "Frequently asked questions",
      items: [
        { q: "How much does a website cost?", a: "It depends on the type of site, features and design. Once we understand your idea, we provide a clear quote tailored to your project." },
        { q: "How much does an app cost?", a: "Every app is unique. The price varies with features and complexity. Talk to us and we'll prepare a personalised proposal." },
        { q: "How long does a project take?", a: "The timeline depends on the size and features. We always agree on a realistic schedule with you before starting." },
        { q: "Does AngoAPPS only work in Luanda?", a: "No. We work with clients across the country and the whole process can be done remotely with continuous support." },
        { q: "Do you create custom solutions?", a: "Yes. We analyse your idea and develop a digital solution fully tailored to your needs." },
        { q: "Can I just bring an idea and you develop it?", a: "Yes. Just share your idea with us. We help structure, plan and turn it into something real." },
        { q: "Can you build an app for my company?", a: "Yes. We build apps for companies across different industries, adapted to your business and customers." },
      ],
    },
    finalCta: {
      title: "Ready to take your business digital?",
      subtitle: "Talk to AngoAPPS and tell us your idea.",
      whatsapp: "Chat on WhatsApp",
      quote: "Request a quote",
    },
    footer: {
      tagline: "We turn ideas into digital solutions.",
      nav: "Navigation",
      contact: "Contact",
      links: [
        { label: "Home", href: "#inicio" },
        { label: "Services", href: "#servicos" },
        { label: "Solutions", href: "#solucoes" },
        { label: "Demos", href: "#demonstracoes" },
        { label: "About", href: "#sobre" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#orcamento" },
      ],
      rights: "© 2026 AngoAPPS. All rights reserved.",
    },
  },
};

const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState("pt");
  const t = translations[lang];
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
