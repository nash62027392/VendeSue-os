// Base de datos de VendeSueños - Iquitos, Perú
export const VENDORS_DATA = [
  {
    id: "v-1",
    name: "Doña Rosa Huamán",
    alias: "La Reina del Aguaje de Tahuayo",
    category: "Frutas Amazónicas",
    tagline: "22 años llevando el aguaje más cremoso de la selva a las familias loretanas.",
    boothName: "Carretilla 'El Maná del Aguaje'",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=1000&q=80",
    zone: "Plaza de Armas / Jr. Próspero",
    locationDetail: "Jr. Próspero cuadra 4 con Morona (a media cuadra de la Plaza de Armas de Iquitos)",
    mapCoords: { x: 48, y: 38 }, // porcentaje sobre el mapa interactivo de Iquitos
    hours: "7:00 AM - 5:30 PM (Lunes a Sábado)",
    phone: "+51 965 123 456",
    paymentMethods: ["Yape", "Plin", "Efectivo"],
    rating: 4.9,
    reviewsCount: 142,
    verified: true,
    story: `Llegué a Iquitos desde el río Tahuayo hace más de 20 años con mi canasta de paja. Empecé vendiendo aguaje bolsita por bolsita para pagar los cuadernos de mis cuatro hijos. El sol de Iquitos calienta fuerte, pero el amor por mi familia es más fuerte que cualquier calor. Hoy mi hija mayor ya es enfermera en el Hospital Iquitos y el menor estudia ingeniería en la UNAP. Cada aguaje que pelo con mi cuchillito lo hago con gratitud hacia toda la gente de mi barrio.`,
    products: [
      { id: "p-1", name: "Aguaje Shambo Selecto (Bolsa de 1 kg)", price: "S/. 5.00", desc: "Pulpa carnosa, aceitosa y dulce traída fresco del Tahuayo." },
      { id: "p-2", name: "Aguaje Pelado al Instante con Sal", price: "S/. 2.00", desc: "Porción para comer caminando por el boulevard." },
      { id: "p-3", name: "Pijuayo Cocido con Ají Charapita", price: "S/. 3.50", desc: "Cremoso pijuayo amarillo acompañado de su ajicito molido." }
    ]
  },
  {
    id: "v-2",
    name: "Don Segundo Pizango",
    alias: "El Rey de los Juanes del Malecón",
    category: "Comida Típica Callejera",
    tagline: "El auténtico sabor del juane loretano envuelto en hoja de bijao al calor del río.",
    boothName: "Puesto Móvil 'El Sabor de la Selva'",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    zone: "Boulevard / Malecón Tarapacá",
    locationDetail: "Malecón Tarapacá con Jr. Putumayo, frente a la vista panorámica del Río Itaya",
    mapCoords: { x: 62, y: 32 },
    hours: "6:30 AM - 1:00 PM y 6:00 PM - 10:30 PM",
    phone: "+51 984 567 890",
    paymentMethods: ["Yape", "Efectivo"],
    rating: 5.0,
    reviewsCount: 210,
    verified: true,
    story: `Aprendí la receta de mi abuela cocinera de Requena. Muchos piensan que el trabajo ambulante es fácil, pero nos levantamos a las 3:00 de la madrugada para lavar el arroz, dorar la gallina de chacra con palillo y sacha culantro, y atar cada hoja de bijao con soga de plátano. La sonrisa del cliente cuando abre el juane y sale ese vapor oloroso es el mejor pago del mundo. Con VendeSueños queremos que los turistas y vecinos nos ubiquen rápido sin intermediarios.`,
    products: [
      { id: "p-4", name: "Juane Especial de Gallina de Chacra", price: "S/. 12.00", desc: "Presa entera de gallina criolla, huevo duro y aceituna en arroz aromatizado." },
      { id: "p-5", name: "Tacacho con Cecina Ahumada y Chorizo", price: "S/. 14.00", desc: "Dos bolas de plátano bellaco frito y machacado con manteca y cecina tierna." },
      { id: "p-6", name: "Piqueo de Chonta con Salsa de Cocona", price: "S/. 6.00", desc: "Finas tiras de palmito fresco con limón y cebolla morada." }
    ]
  },
  {
    id: "v-3",
    name: "Señora Mirtha Yumbato",
    alias: "Maestra Tejedora de Belén",
    category: "Artesanías Amazónicas",
    tagline: "Fibras de chambira tejidas con la sabiduría y magia de nuestras raíces ancestrales.",
    boothName: "Taller Rodante 'Manos de la Selva'",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80",
    zone: "Mercado de Belén / Venecia Loretana",
    locationDetail: "Entrada principal al Mercado de Belén, Jr. Ramírez Hurtado cuadra 8",
    mapCoords: { x: 54, y: 64 },
    hours: "8:00 AM - 4:30 PM todos los días",
    phone: "+51 972 345 678",
    paymentMethods: ["Yape", "Plin", "Efectivo"],
    rating: 4.8,
    reviewsCount: 96,
    verified: true,
    story: `Nací en una comunidad indígena del río Nanay. La chambira es una palmera que nos regala su fibra resistente. Yo misma extraigo las hebras, las hiervo con semillas de huito para el negro, achiote para el rojo y azafrán de monte para el amarillo. Vendo mis bolsos y pulseras en la calle para que el arte amazónico no muera y para sostener a mis nietos. Cada pulserita lleva una bendición y el deseo de un buen camino para quien la usa.`,
    products: [
      { id: "p-7", name: "Bolso Shicra de Chambira Multicolor", price: "S/. 35.00", desc: "Tejido cerrado súper resistente con tintes naturales de la selva." },
      { id: "p-8", name: "Pulseras de Huayruro y Semillas de Ojo de Buey", price: "S/. 5.00", desc: "Protección y energía amazónica tradicional para la muñeca." },
      { id: "p-9", name: "Hamaca Pequeña Artesanal de Descanso", price: "S/. 75.00", desc: "Fresca y suave, tejida punto por punto en telar tradicional." }
    ]
  },
  {
    id: "v-4",
    name: "Lucho 'El Choche' Meléndez",
    alias: "El Refresquero Legendario de la 28",
    category: "Bebidas y Refrescos Heladitos",
    tagline: "El alivio más frío contra el ardiente sol loretano con pura fruta recién exprimida.",
    boothName: "Triciclo 'El Oasis Charapa'",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80",
    zone: "Plaza 28 de Julio",
    locationDetail: "Plaza 28 de Julio, esquina con Jr. Bermúdez (cerca al monumento central)",
    mapCoords: { x: 34, y: 48 },
    hours: "9:00 AM - 7:00 PM",
    phone: "+51 951 890 123",
    paymentMethods: ["Yape", "Efectivo"],
    rating: 4.9,
    reviewsCount: 310,
    verified: true,
    story: `Iquitos tiene el sol más lindo pero también el más picante. Con mi triciclo azul recorro la plaza desde hace 15 años. Todo es con agua hervida purificada y frutas traídas directito del puerto de productores: camu camu con su altísima vitamina C, cocona con su toquecito ácido y aguajina bien heladita en baldes de acero inoxidable con hielo picado. ¡Aquí nadie se va con sed, hermano!`,
    products: [
      { id: "p-10", name: "Vaso Gigante de Camu Camu Helado", price: "S/. 3.00", desc: "Súper refrescante, energizante natural y vitamina C pura." },
      { id: "p-11", name: "Aguajina Cremosa Heladita", price: "S/. 3.50", desc: "Preparada con aguaje macerado y toquecito de azúcar rubia." },
      { id: "p-12", name: "Chicha de Jora Amazónica con Especias", price: "S/. 2.50", desc: "Elaborada con maíz morado y canela clavo al estilo loretano." }
    ]
  },
  {
    id: "v-5",
    name: "Doña Delia Macahuachi",
    alias: "La Reina del Pescado Asado",
    category: "Pescados y Parrilla Amazónica",
    tagline: "Paiche, gamitana y suri asados con leña y amor a orillas del majestuoso Nanay.",
    boothName: "Parrilla Callejera 'El Rincón de Bellavista'",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    zone: "Puerto Bellavista Nanay",
    locationDetail: "Embarcadero de Bellavista Nanay, puesto móvil 14 frente al malecón del río Nanay",
    mapCoords: { x: 22, y: 18 },
    hours: "11:00 AM - 8:30 PM (Viernes a Domingo y feriados)",
    phone: "+51 993 456 712",
    paymentMethods: ["Yape", "Plin", "Efectivo"],
    rating: 5.0,
    reviewsCount: 184,
    verified: true,
    story: `Bellavista Nanay es el punto de encuentro de los iquiteños los fines de semana. Desde temprano prendemos el fogón con carbón de leña y envolvemos los lomos de paiche y doncella con hojas frescas de bijao. Mi sazón es puro cariño y ají dulce. El trabajo de la carretilla nos permite mantener a nuestros padres ancianos y darle trabajo a dos jovencitas de mi comunidad.`,
    products: [
      { id: "p-13", name: "Lomo de Paiche Asado en Hoja de Bijao", price: "S/. 20.00", desc: "Filete jugoso asado lentamente al carbón, acompañado de yuca y ajicito." },
      { id: "p-14", name: "Brocheta de Suri Tostadito a la Parrilla", price: "S/. 6.00", desc: "Tradición culinaria de la selva con toquecito de sal de maras." },
      { id: "p-15", name: "Porción de Patacones con Cecina Frita", price: "S/. 10.00", desc: "Plátano verde crocante aplastado con trozos de cecina loretana." }
    ]
  }
];

// Catálogo Consolidado de Productos
export const PRODUCTS_CATALOG = [
  {
    id: "prod-1",
    name: "Juane Especial de Gallina de Chacra",
    category: "Comida Típica",
    price: 12.00,
    priceFormatted: "S/. 12.00",
    vendorName: "Don Segundo Pizango",
    vendorAlias: "El Rey de los Juanes",
    vendorId: "v-2",
    zone: "Malecón Tarapacá",
    phone: "+51984567890",
    isWeeklyStar: true,
    badge: "⭐ Producto de la Semana",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    description: "Plato bandera de Iquitos envuelto en aromática hoja de bijao. Relleno con generosa presa de gallina criolla, huevo duro y aceituna con arroz al palillo."
  },
  {
    id: "prod-2",
    name: "Aguaje Shambo Selecto de Tahuayo",
    category: "Frutas Frescas",
    price: 5.00,
    priceFormatted: "S/. 5.00",
    vendorName: "Doña Rosa Huamán",
    vendorAlias: "La Reina del Aguaje",
    vendorId: "v-1",
    zone: "Jr. Próspero / Plaza de Armas",
    phone: "+51965123456",
    badge: "🔥 Más Pedido",
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=800&q=80",
    description: "Kilo de aguaje de primera calidad, suave, grasosito y dulce. Ideal para comer directo o preparar aguajina casera."
  },
  {
    id: "prod-3",
    name: "Tacacho con Cecina y Chorizo de Selva",
    category: "Comida Típica",
    price: 14.00,
    priceFormatted: "S/. 14.00",
    vendorName: "Don Segundo Pizango",
    vendorAlias: "El Rey de los Juanes",
    vendorId: "v-2",
    zone: "Malecón Tarapacá",
    phone: "+51984567890",
    badge: "🔥 Calientito",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    description: "Dos sabrosas bolas de plátano verde machacado con chicharrón, acompañadas de cecina ahumada al carbón de leña."
  },
  {
    id: "prod-4",
    name: "Vaso de Camu Camu Heladísimo",
    category: "Bebidas",
    price: 3.00,
    priceFormatted: "S/. 3.00",
    vendorName: "Lucho 'El Choche' Meléndez",
    vendorAlias: "El Refresquero Legendario",
    vendorId: "v-4",
    zone: "Plaza 28 de Julio",
    phone: "+51951890123",
    badge: "❄️ Anticalor",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    description: "El cítrico más potente de la Amazonía servido con abundante hielo picado para combatir los 35°C de Iquitos."
  },
  {
    id: "prod-5",
    name: "Bolso Shicra Tejido de Chambira",
    category: "Artesanías",
    price: 35.00,
    priceFormatted: "S/. 35.00",
    vendorName: "Señora Mirtha Yumbato",
    vendorAlias: "Maestra Tejedora de Belén",
    vendorId: "v-3",
    zone: "Mercado de Belén",
    phone: "+51972345678",
    badge: "🎨 Hecho a Mano",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    description: "Bolso artesanal tejido con fibra natural de chambira teñida con plantas amazónicas. Duradero, ecológico y con diseños tradicionales."
  },
  {
    id: "prod-6",
    name: "Paiche Asado al Carbón en Bijao",
    category: "Pescados y Parrilla",
    price: 20.00,
    priceFormatted: "S/. 20.00",
    vendorName: "Doña Delia Macahuachi",
    vendorAlias: "La Reina del Pescado Asado",
    vendorId: "v-5",
    zone: "Bellavista Nanay",
    phone: "+51993456712",
    badge: "🐟 Especialidad",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    description: "El gigante de los ríos amazónicos cocido en sus propios jugos con hierbas de monte sobre carbón encendido."
  },
  {
    id: "prod-7",
    name: "Pulseras de Huayruro y Ojo de Buey",
    category: "Artesanías",
    price: 5.00,
    priceFormatted: "S/. 5.00",
    vendorName: "Señora Mirtha Yumbato",
    vendorAlias: "Maestra Tejedora de Belén",
    vendorId: "v-3",
    zone: "Mercado de Belén",
    phone: "+51972345678",
    badge: "🍀 Buena Suerte",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Amuleto de protección ancestral contra la mala vibra, elaborado con semillas del bosque primario loretano."
  },
  {
    id: "prod-8",
    name: "Aguajina Cremosa con Toque de Miel",
    category: "Bebidas",
    price: 3.50,
    priceFormatted: "S/. 3.50",
    vendorName: "Lucho 'El Choche' Meléndez",
    vendorAlias: "El Refresquero Legendario",
    vendorId: "v-4",
    zone: "Plaza 28 de Julio",
    phone: "+51951890123",
    badge: "🍯 Tradicional",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    description: "Deliciosa bebida cremosa preparada con aguaje recién despulpado, canela y endulzada con panela de monte."
  }
];

// Producto de la Semana Destacado
export const WEEKLY_STAR_PRODUCT = {
  title: "El Juane Caliente de Don Segundo",
  subtitle: "Tradición y amor de familia en cada bocado frente al río Itaya",
  productName: "Juane Especial de Gallina de Chacra",
  originalPrice: "S/. 15.00",
  specialPrice: "S/. 12.00",
  discountTag: "Ahorra S/. 3.00 con VendeSueños",
  vendorName: "Don Segundo Pizango",
  location: "Malecón Tarapacá (Boulevard de Iquitos)",
  badge: "Puesto Destacado de la Semana",
  image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
  vendorPhone: "+51984567890",
  storySnippet: "Don Segundo lleva 18 años sazonando juanes con sacha culantro fresco traído de Requena. Esta semana apoya a su puesto y disfruta del auténtico sabor loretano.",
  reviewsAverage: 5.0,
  soldThisWeek: 420
};

// Consejos Sencillos para Vendedores y Compradores
export const TIPS_DATA = {
  vendors: [
    {
      icon: "📱",
      title: "Cobra fácil con Yape y Plin",
      tip: "Muchos clientes ya no cargan monedas por el calor. Imprime tu código QR en una mica plástica y cuélgalo visible en tu carretilla para aumentar tus ventas un 40%."
    },
    {
      icon: "🌿",
      title: "Higiene y presentación impecable",
      tip: "El clima caliente de Iquitos exige cuidado: usa mandil limpio, cofia para el cabello y cubre tus alimentos con tul o vitrina de vidrio. La vista atrae al cliente."
    },
    {
      icon: "📍",
      title: "Actualiza tu punto del día",
      tip: "Si llueve y te trasladas bajo un techo o al portal de la plaza, avisa en tu estado de WhatsApp o en VendeSueños para que tus clientes fijos no te pierdan."
    },
    {
      icon: "💬",
      title: "La calidez charapa fideliza",
      tip: "Un 'buenos días, vecino' con una sonrisa sincera y un pilón de yapita hacen que el cliente vuelva todos los días a tu puesto."
    }
  ],
  buyers: [
    {
      icon: "🤝",
      title: "El regateo justo",
      tip: "Detrás de cada sol hay una madrugada de esfuerzo, lluvia y carga pesada. Pagar el precio justo es reconocer la dignidad y el sustento de una familia loretana."
    },
    {
      icon: "♻️",
      title: "Lleva tu propia bolsita de tela",
      tip: "Ayuda a mantener limpio nuestro hermoso Iquitos y el río Amazonas llevando tu bolsa reutilizable al comprar tus frutas o juanes."
    },
    {
      icon: "⭐",
      title: "Recomienda y comparte en redes",
      tip: "Una foto en tus estados de WhatsApp o Facebook recomendando la carretilla de tu vendedor favorito le trae nuevos clientes de inmediato."
    }
  ]
};

// Muro de Apoyo - Notas Adhesivas Iniciales
export const INITIAL_SUPPORT_NOTES = [
  {
    id: "n-1",
    author: "Giancarlo V. (Estudiante UNAP)",
    target: "Para Doña Rosa Huamán",
    message: "¡Doña Rosa, sus aguajes siempre me salvan en las tardes de clases! Gracias por su alegría de siempre. ¡Que sigan los éxitos!",
    color: "#fef08a", // amarillo pastel
    date: "Hace 2 horas",
    likes: 24
  },
  {
    id: "n-2",
    author: "Marita & Carlos (Turistas de Lima)",
    target: "Para Don Segundo Pizango",
    message: "Probamos los juanes en el Boulevard al atardecer y quedamos maravillados. ¡El mejor juane que comimos en todo el Perú!",
    color: "#fed7aa", // naranja pastel
    date: "Ayer",
    likes: 38
  },
  {
    id: "n-3",
    author: "Tito (Mototaxista de Punchana)",
    target: "Para Lucho 'El Choche'",
    message: "Chochera, tus refrescos de camu camu con su yapa me dan energía para aguantar toda la faena en la moto. ¡Buena vibra!",
    color: "#bbf7d0", // verde pastel
    date: "Hace 1 día",
    likes: 19
  },
  {
    id: "n-4",
    author: "Prof. Elena Saldaña",
    target: "Para Señora Mirtha Yumbato",
    message: "Señora Mirtha, mi bolso de chambira que le compré en Belén me duró años y todo el mundo me lo piropea. Valoro mucho su arte.",
    color: "#fbcfe8", // rosa pastel
    date: "Hace 2 días",
    likes: 31
  }
];

// Opciones de la Ruleta del Emprendimiento
export const ROULETTE_OPTIONS = [
  { text: "🎁 Yapa gratis de aguaje", color: "#f97316", prize: "¡Te ganaste una yapa de aguaje en tu próxima compra con Doña Rosa!" },
  { text: "🍋 1 Vaso de Cocona Gratis", color: "#ea580c", prize: "¡Reclama un vasito helado con Don Lucho en la Plaza 28 de Julio!" },
  { text: "✨ Bendición Amazónica", color: "#c2410c", prize: "¡La energía de los ríos de Loreto te acompañará con éxito en todo lo que hagas hoy!" },
  { text: "⭐ 10% Descuento en Artesanías", color: "#fb923c", prize: "¡10% de descuento en bolsos de chambira con la Sra. Mirtha en Belén!" },
  { text: "🔥 Piqueo sorpresa con Don Segundo", color: "#f59e0b", prize: "¡Don Segundo te regalará una porción extra de patacones crocantes!" },
  { text: "💚 Saludo en el Muro de Honor", color: "#d97706", prize: "¡Tu nombre aparecerá como Padrino de Honor de los emprendedores de Iquitos!" }
];

// Encuesta Comunitaria en Vivo
export const INITIAL_POLL = {
  question: "¿Cuál es tu antojo callejero favorito al caminar por las calles de Iquitos?",
  totalVotes: 384,
  options: [
    { id: "opt-1", label: "Juane calientito con ají de cocona", votes: 162, percentage: 42 },
    { id: "opt-2", label: "Aguaje Shambo recién pelado con sal", votes: 115, percentage: 30 },
    { id: "opt-3", label: "Tacacho con cecina ahumada", votes: 77, percentage: 20 },
    { id: "opt-4", label: "Vaso gigante de Camu Camu heladísimo", votes: 30, percentage: 8 }
  ]
};

// Zonas y Puntos de Vendedores en Iquitos (Mapa)
export const IQUITOS_MAP_ZONES = [
  {
    id: "zone-1",
    name: "Plaza de Armas & Jr. Próspero",
    description: "Corazón comercial de Iquitos, lleno de fruteros, aguajeras y artesanos.",
    x: 48,
    y: 38,
    icon: "🏛️",
    vendorsCount: 85
  },
  {
    id: "zone-2",
    name: "Boulevard / Malecón Tarapacá",
    description: "Mirador con brisa del río Itaya, ideal para juanes, tacachos y refrescos al atardecer.",
    x: 62,
    y: 32,
    icon: "🌅",
    vendorsCount: 64
  },
  {
    id: "zone-3",
    name: "Mercado de Belén (Venecia Loretana)",
    description: "El mercado fluvial más vibrante del mundo, plantas medicinales, chambira y pescados.",
    x: 54,
    y: 64,
    icon: "🛶",
    vendorsCount: 110
  },
  {
    id: "zone-4",
    name: "Plaza 28 de Julio",
    description: "La plaza más grande de Loreto, famosa por sus triciclos refresqueros y dulces.",
    x: 34,
    y: 48,
    icon: "🌴",
    vendorsCount: 45
  },
  {
    id: "zone-5",
    name: "Puerto Bellavista Nanay",
    description: "Embarcadero tradicional con las mejores parrillas de paiche, gamitana y suri.",
    x: 22,
    y: 18,
    icon: "🐟",
    vendorsCount: 38
  }
];

