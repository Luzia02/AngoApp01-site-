export const WHATSAPP = "244959384015";
export const WHATSAPP_DISPLAY = "+244 959 384 015";
export const INSTAGRAM = "https://www.instagram.com/angoapps";
export const INSTAGRAM_HANDLE = "@angoapps";
export const EMAIL = "angoapps0@gmail.com";

export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/bcefc31d-9925-496e-aa37-107b08311035/images/17c5d66da9397b61c24a9b861d3e26df571976966be6e799d12ca0ea35f0f23f.jpeg",
  orb: "https://static.prod-images.emergentagent.com/jobs/bcefc31d-9925-496e-aa37-107b08311035/images/52bce3b974733a75a4795c9ea817aab79ece11b7d3334880a6c05a2eb46123fb.jpeg",
  mobile: "https://static.prod-images.emergentagent.com/jobs/bcefc31d-9925-496e-aa37-107b08311035/images/e0096cd4c6dba8ee453ddb42ef6da332773172f841a507fb3faad0e4dfb497d5.jpeg",
  luanda: "https://images.unsplash.com/photo-1630343350724-2eafe052719f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
};

// Fictional demonstration businesses (clearly demos).
export const DEMOS = [
  {
    id: "rent-a-car",
    key: "RENT-A-CAR",
    business: "LuandaDrive",
    image: "https://images.unsplash.com/photo-1618642624018-a370cbf3cd80?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Frota", "Reservas", "Contacto"], en: ["Home", "Fleet", "Booking", "Contact"] },
    tag: { pt: "Aluguer de viaturas premium em Luanda", en: "Premium car rental in Luanda" },
    hero: { pt: "Conduza a cidade à sua maneira.", en: "Drive the city your way." },
    features: {
      pt: ["Catálogo de frota com fotos", "Reserva online por datas", "Preços por dia e por semana", "Pagamento e confirmação por WhatsApp"],
      en: ["Fleet catalogue with photos", "Online date-based booking", "Daily & weekly pricing", "WhatsApp confirmation & payment"],
    },
  },
  {
    id: "imobiliaria",
    key: "IMOBILIÁRIA",
    business: "Kianda Imóveis",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Imóveis", "Vender", "Contacto"], en: ["Home", "Listings", "Sell", "Contact"] },
    tag: { pt: "Compra, venda e arrendamento em Angola", en: "Buy, sell and rent in Angola" },
    hero: { pt: "O imóvel certo para si.", en: "The right property for you." },
    features: {
      pt: ["Listagem de imóveis com galeria", "Filtros por zona e preço", "Página de detalhe por imóvel", "Pedido de visita por WhatsApp"],
      en: ["Property listings with gallery", "Filters by area and price", "Detail page per property", "Book a visit via WhatsApp"],
    },
  },
  {
    id: "restaurante",
    key: "RESTAURANTE",
    business: "Sabores da Ilha",
    image: "https://images.unsplash.com/photo-1782834294806-d0431419f024?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Menu", "Reservas", "Contacto"], en: ["Home", "Menu", "Reservations", "Contact"] },
    tag: { pt: "Cozinha angolana e internacional", en: "Angolan & international cuisine" },
    hero: { pt: "Sabores que contam histórias.", en: "Flavours that tell stories." },
    features: {
      pt: ["Menu digital com fotos e preços", "Reserva de mesa online", "Galeria do espaço e pratos", "Localização e horário"],
      en: ["Digital menu with photos & prices", "Online table reservations", "Space & dishes gallery", "Location and opening hours"],
    },
  },
  {
    id: "escola",
    key: "ESCOLA",
    business: "Colégio Futuro",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Cursos", "Matrícula", "Contacto"], en: ["Home", "Programs", "Enrollment", "Contact"] },
    tag: { pt: "Educação de qualidade para o futuro", en: "Quality education for the future" },
    hero: { pt: "Preparamos os líderes de amanhã.", en: "Preparing tomorrow's leaders." },
    features: {
      pt: ["Apresentação de cursos e níveis", "Formulário de pré-matrícula", "Calendário e comunicados", "Portal para pais e alunos"],
      en: ["Programs & levels overview", "Pre-enrollment form", "Calendar & announcements", "Portal for parents & students"],
    },
  },
  {
    id: "hotel",
    key: "HOTEL",
    business: "Hotel Baía Azul",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Quartos", "Reservas", "Contacto"], en: ["Home", "Rooms", "Booking", "Contact"] },
    tag: { pt: "Hospitalidade premium à beira-mar", en: "Premium seaside hospitality" },
    hero: { pt: "Descanse com vista para o oceano.", en: "Rest with an ocean view." },
    features: {
      pt: ["Tipos de quarto com galeria", "Reserva por datas e hóspedes", "Serviços e comodidades", "Confirmação por WhatsApp"],
      en: ["Room types with gallery", "Booking by dates & guests", "Services & amenities", "WhatsApp confirmation"],
    },
  },
  {
    id: "barbearia",
    key: "SALÃO / BARBEARIA",
    business: "Estilo Barbearia",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Serviços", "Marcar", "Contacto"], en: ["Home", "Services", "Book", "Contact"] },
    tag: { pt: "Cortes e cuidado com estilo", en: "Cuts and grooming with style" },
    hero: { pt: "O seu visual, no ponto certo.", en: "Your look, on point." },
    features: {
      pt: ["Lista de serviços e preços", "Marcação de horário online", "Galeria de trabalhos", "Lembretes por WhatsApp"],
      en: ["Service list with prices", "Online appointment booking", "Portfolio gallery", "WhatsApp reminders"],
    },
  },
  {
    id: "delivery",
    key: "DELIVERY",
    business: "JáChega Delivery",
    image: "https://images.unsplash.com/photo-1612006567758-1846b36dd130?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Lojas", "Pedidos", "Contacto"], en: ["Home", "Stores", "Orders", "Contact"] },
    tag: { pt: "Entregas rápidas em toda a cidade", en: "Fast deliveries across the city" },
    hero: { pt: "O que precisa, entregue já.", en: "What you need, delivered now." },
    features: {
      pt: ["Catálogo de lojas e produtos", "Carrinho e checkout simples", "Acompanhamento do pedido", "Pedido finalizado por WhatsApp"],
      en: ["Stores & products catalogue", "Simple cart & checkout", "Order tracking", "Order completed via WhatsApp"],
    },
  },
  {
    id: "empresa",
    key: "EMPRESA / SERVIÇOS",
    business: "Prestígio Serviços",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    accent: "#00E5FF",
    nav: { pt: ["Início", "Serviços", "Sobre", "Contacto"], en: ["Home", "Services", "About", "Contact"] },
    tag: { pt: "Presença digital para a sua empresa", en: "Digital presence for your company" },
    hero: { pt: "A sua empresa, com um site à altura.", en: "Your company, with a site to match." },
    features: {
      pt: ["Apresentação institucional", "Portefólio de serviços", "Formulário de contacto", "Integração com WhatsApp"],
      en: ["Institutional presentation", "Services portfolio", "Contact form", "WhatsApp integration"],
    },
  },
];
