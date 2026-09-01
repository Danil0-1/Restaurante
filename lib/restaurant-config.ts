// =============================================================
//  LA BRASA REBELDE — CONFIGURACIÓN EDITABLE
//  Modifica aquí toda la información del restaurante.
//  Los valores entre corchetes [ ] son PLACEHOLDERS: reemplázalos
//  por la información real del restaurante.
// =============================================================

// Número de WhatsApp para recibir pedidos (formato internacional, solo dígitos).
// Ejemplo real: "573001112233". Reemplaza el placeholder por el número real.
export const RESTAURANT_WHATSAPP_NUMBER = "573242817131"

export const restaurantConfig = {
  name: "LA BRASA REBELDE",
  tagline: "SABOR SIN REGLAS",
  logo: "/food/logo.png", // Ruta a un logo si se desea (ej. "/logo.png"). Vacío = logotipo tipográfico.
  whatsapp: RESTAURANT_WHATSAPP_NUMBER,
  phone: "3242817131",
  address: "Carrera 27 # 34-18 ",
  neighborhood: "Cabecera del Llano - Bucaramanga",
  instagram: "https://instagram.com/labrasarebelde.fastfood",
  facebook: "https://facebook.com/[USUARIO]",
  tiktok: "https://tiktok.com/@[USUARIO]",
}

export type CategoryId =
  | "hamburguesas"
  | "perros"
  | "tuberculos"
  | "desgranados"
  | "bebidas"

export type Category = {
  id: CategoryId
  name: string
  short: string
  image: string
}

export const categories: Category[] = [
  { id: "hamburguesas", name: "Hamburguesas", short: "Hamburguesas", image: "/food/burger-1.png" },
  { id: "perros", name: "Perros", short: "Perros", image: "/food/hotdog-1.png" },
  { id: "tuberculos", name: "Tubérculos", short: "Tubérculos desquiciados", image: "/food/fries-1.png" },
  { id: "desgranados", name: "Desgranados", short: "Desgranados", image: "/food/desgranado.png" },
  { id: "bebidas", name: "Bebidas", short: "Bebidas", image: "/food/granizado.png" },
]

export type Product = {
  id: string
  name: string
  category: CategoryId
  description: string
  price: number | null // null = precio por confirmar (no inventado)
  image: string
  variantLabel?: string // ej. "Sabor"
  variants?: string[] // opciones seleccionables (ej. sabores del granizado)
}

export const products: Product[] = [
  // ---------------- HAMBURGUESAS ----------------
  {
    id: "flora-crunch",
    name: "La Flora Crunch",
    category: "hamburguesas",
    description:
      "Jugosa carne de res al carbón, jamón, doble queso cheddar, lechuga, tomate, cebolla al gusto (natural, grille o caramelizada), sweet relish (pepinos agridulces), pan Brioche sellado en mantequilla.",
    price: 22000,
    image: "/food/burger-1.png",
  },
  {
    id: "flor-parrilla",
    name: "La Flor de la Parrilla",
    category: "hamburguesas",
    description:
      "Jugosa carne de res, pollo desmechado bañado en nuestra deliciosa tártara, tocineta, mix de quesos (cheddar y mozzarella), tomate, lechuga y cebolla al gusto (natural, grille o caramelizada), sweet relish, pan Brioche sellado en mantequilla.",
    price: 21000,
    image: "/food/burger-2.png",
  },
  {
    id: "capullo-clasico",
    name: "El Capullo Clásico",
    category: "hamburguesas",
    description:
      "Jugosa carne de res, jugoso filete de pechuga a la brasa con chimichurri, mermelada de tocineta, cebolla al gusto (natural, caramelizada o grille), queso cheddar, tomate y lechuga, pan brioche sellado en mantequilla.",
    price: 16000,
    image: "/food/burger-1.png",
  },
  {
    id: "silvestre",
    name: "La Silvestre",
    category: "hamburguesas",
    description:
      "Doble carne de res doblemente jugosa, doble queso cheddar, doble tocineta ahumada, cebolla al gusto (natural, grille o caramelizada), sweet relish (pepinos agridulces), tomate, lechuga romana, pan Brioche sellado en mantequilla.",
    price: 19000,
    image: "/food/burger-3.png",
  },
  {
    id: "hojarasca",
    name: "La Hojarasca",
    category: "hamburguesas",
    description:
      "Jugosa carne de res, queso cheddar, jugosa carne desmechada, patacón de maduro, queso rallado, cebolla al gusto (natural, grille o caramelizada), tomate y lechuga, pan Brioche sellado en mantequilla.",
    price: 24000,
    image: "/food/burger-2.png",
  },
  {
    id: "enrredadera",
    name: "La Enrredadera",
    category: "hamburguesas",
    description:
      "Jugosa carne de res, chorizo caramelizado, queso apanado, aros de cebolla crocantes, tomate y lechuga, pan Brioche sellado en mantequilla.",
    price: 22000,
    image: "/food/burger-3.png",
  },
  {
    id: "burguer-bosque",
    name: "Burguer del Bosque",
    category: "hamburguesas",
    description:
      "Jugosa carne Angus, queso cheddar, queso Philadelphia, doble tocineta ahumada, crocante de parmesano, sweet relish (pepinos agridulces), aros de cebolla crocantes, tomate y lechuga, pan Brioche sellado en mantequilla.",
    price: 19000,
    image: "/food/hero-burger.png",
  },
  {
    id: "reina-brasa",
    name: "La Reina de la Brasa",
    category: "hamburguesas",
    description:
      "Jugosa carne de res, pechuga apanada, crocante de parmesano, queso apanado, aros de cebolla crocantes, sweet relish (pepinos agridulces), tomate y lechuga, pan Brioche sellado en mantequilla.",
    price: 25000,
    image: "/food/burger-2.png",
  },
  {
    id: "botanica-doble",
    name: "La Botánica Doble",
    category: "hamburguesas",
    description:
      "Jugosa carne Angus, pulled pork (jugosa carne de cerdo desmechada), mix de quesos, aros de cebolla crujiente, crocante de parmesano, pimentón caramelizado, queso mascarpone, vegetales frescos (tomate y lechuga), pan Brioche sellado en mantequilla.",
    price: 25000,
    image: "/food/burger-3.png",
  },

  // ---------------- PERROS ----------------
  {
    id: "criollo",
    name: "El Criollo",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, cebolla al gusto (natural, crispy o caramelizada), sweet relish (pepinos agridulces), papa ripio, queso rallado, queso fundido.",
    price: 14000,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-campo",
    name: "Perro de Campo",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, pollo desmechado bañado en nuestra deliciosa tártara, sweet relish (pepinos agridulces), cebolla al gusto (natural, caramelizada o crispy), queso fundido y tocineta.",
    price: 17500,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-bosque",
    name: "Perro de Bosque",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, carne desmechada, cebolla al gusto (natural, crispy o caramelizada), sweet relish (pepinos agridulces), queso fundido y tocineta.",
    price: 18500,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-encantado",
    name: "Perro Encantado",
    category: "perros",
    description:
      "Pan Brioche, chorizo, cebolla al gusto (natural, crispy o caramelizada), queso rallado, sweet relish (pepinos agridulces), mix de tocineta y maíz fundidos en queso mozzarella, aros de cebolla crocante.",
    price: 19500,
    image: "/food/hotdog-2.png",
  },
  {
    id: "perro-organico",
    name: "Perro Orgánico",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, cebolla al gusto (natural, crispy o caramelizada), sweet relish (pepinos agridulces), jugosa carne desmechada, maduritos fritos en cuadritos, queso rallado, queso mozzarella fundido y aros de cebolla.",
    price: 22000,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-matorral",
    name: "Perro del Matorral",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, cebolla al gusto (natural, crispy o caramelizada), pollo desmechado, carne desmechada, sweet relish (pepinos agridulces), queso fundido y tocineta.",
    price: 22000,
    image: "/food/hotdog-2.png",
  },
  {
    id: "guardian-rebelde",
    name: "El Guardián Rebelde",
    category: "perros",
    description:
      "Pan Brioche, salchicha americana, chorizo BBQ picante, cebolla al gusto (natural, caramelizada o crispy), Doritos Flaming Hot, chicharrón picante, sweet relish, queso fundido y aros de cebolla.",
    price: 21000,
    image: "/food/hotdog-2.png",
  },

  // ---------------- TUBÉRCULOS DESQUICIADOS ----------------
  {
    id: "papas-silvestre",
    name: "Papas Silvestre",
    category: "tuberculos",
    description:
      "Papas a la francesa, salchicha americana, chorizo, pollo desmechado, cebolla opcional al gusto (grille, caramelizada o crispy), queso rallado y queso mozzarella fundido.",
    price: 24500,
    image: "/food/fries-1.png",
  },
  {
    id: "papas-huerta",
    name: "Papas de la Huerta",
    category: "tuberculos",
    description: "Salchicha americana, papas fritas, queso rallado y queso fundido.",
    price: 24500,
    image: "/food/fries-1.png",
  },
  {
    id: "salchipapa",
    name: "Salchipapa",
    category: "tuberculos",
    description: "",
    price: 25000,
    image: "/food/fries-2.png",
  },
  {
    id: "papas-rebeldes",
    name: "Papas Rebeldes",
    category: "tuberculos",
    description: "",
    price: 13000,
    image: "/food/fries-2.png",
  },
  {
    id: "choripapa",
    name: "Choripapa",
    category: "tuberculos",
    description:
      "Chorizo de cerdo, papas fritas, cebolla opcional al gusto (grille, caramelizada o crispy).",
    price: 15000,
    image: "/food/fries-2.png",
  },
  {
    id: "papas-invernadero",
    name: "Papas de Invernadero",
    category: "tuberculos",
    description:
      "Papas a la francesa, salchicha americana, chorizo, pollo desmechado, carne desmechada, cebolla opcional al gusto (grille, caramelizada o crispy), queso rallado y queso mozzarella fundido.",
    price: 23500,
    image: "/food/fries-1.png",
  },

  // ---------------- DESGRANADOS ----------------
  {
    id: "brotes-primavera",
    name: "Brotes de Primavera",
    category: "desgranados",
    description:
      "Maíz tierno, pollo desmechado, jamón, queso mozzarella fundido, queso rallado, acompañado de papas a la francesa.",
    price: 19000,
    image: "/food/desgranado.png",
  },
  {
    id: "brotes-verano",
    name: "Brotes de Verano",
    category: "desgranados",
    description:
      "Maíz tierno, pollo desmechado, jamón, queso mozzarella fundido, queso rallado, acompañado de papas a la francesa.",
    price: 22500,
    image: "/food/desgranado.png",
  },
  {
    id: "brotes-otono",
    name: "Brotes de Otoño",
    category: "desgranados",
    description:
      "Maíz tierno, salchicha tipo ranchera, pechuga a la plancha en cuadritos, carne a la plancha en cuadritos, queso fundido, queso rallado, acompañado de papas a la francesa.",
    price: 21500,
    image: "/food/desgranado.png",
  },
  {
    id: "brotes-invierno",
    name: "Brotes de Invierno",
    category: "desgranados",
    description:
      "Maíz tierno, camarones, pollo desmechado, tocineta, queso fundido, queso rallado, acompañado de papas a la francesa.",
    price: 26000,
    image: "/food/desgranado.png",
  },

  // ---------------- BEBIDAS ----------------
  {
    id: "granizado",
    name: "Granizados",
    category: "bebidas",
    description: "Granizado de fruta natural. Elige tu sabor favorito.",
    price: 8000,
    image: "/food/granizado.png",
    variantLabel: "Sabor",
    variants: [
      "Lulo",
      "Maracuyá",
      "Mango",
      "Maracumango",
      "Frutos rojos",
      "Limonada en soda",
      "Limonada de coco",
      "Mora",
      "Uva",
    ],
  },
  {
    id: "coca-lata",
    name: "Coca Cola en lata 330 ml",
    category: "bebidas",
    description: "",
    price: 4000,
    image: "/food/soda.png",
  },
  {
    id: "gaseosa-400",
    name: "Gaseosa 400 ml",
    category: "bebidas",
    description: "",
    price: 3500,
    image: "/food/soda.png",
  },
  {
    id: "gaseosa-1500",
    name: "Gaseosa 1.5 L",
    category: "bebidas",
    description: "",
    price: 7500,
    image: "/food/soda.png",
  },
  {
    id: "gaseosa-2500",
    name: "Gaseosa 2.5 L",
    category: "bebidas",
    description: "",
    price: 9500,
    image: "/food/soda.png",
  },
  {
    id: "agua",
    name: "Botella de agua",
    category: "bebidas",
    description: "",
    price: 2000,
    image: "/food/soda.png",
  },
  {
    id: "agua-gas",
    name: "Botella de agua con gas",
    category: "bebidas",
    description: "",
    price: 2500,
    image: "/food/soda.png",
  },
]

export type Promotion = {
  id: string
  title: string
  description: string
  price: string
  date: string
  image: string
}

// Promociones de ejemplo. Ajusta precios, vigencia y condiciones reales antes de publicar.
export const promotions: Promotion[] = [
  {
    id: "promo-1",
    title: "Combo Silvestre + Granizado",
    description:
      "Lleva La Silvestre acompañada de un granizado natural del sabor que quieras y ahorra frente al precio individual.",
    price: "$24.900",
    date: "Válido de lunes a jueves",
    image: "/food/burger-3.png",
  },
  {
    id: "promo-2",
    title: "2x1 en Perros Clásicos",
    description:
      "Todos los miércoles, lleva 2 Perros de Campo por el precio de 1. Ideal para compartir en familia.",
    price: "$17.500",
    date: "Solo los miércoles",
    image: "/food/hotdog-2.png",
  },
  {
    id: "promo-3",
    title: "Combo Choripapa + Gaseosa",
    description:
      "Choripapa clásica acompañada de una gaseosa personal 400 ml a un precio especial.",
    price: "$16.900",
    date: "Todos los días",
    image: "/food/fries-1.png",
  },
]

export type Testimonial = {
  id: string
  name: string
  text: string
}

// Contenido de EJEMPLO. Reemplaza por testimonios reales cuando estén disponibles.
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Danilo",
    text: "Me encantaron las hamburgesas y lo mejor es lo rapido que llegan",
  },
  {
    id: "t2",
    name: "Sara",
    text: "Excelente comida y muy buen servicio. Todo llegó caliente, las porciones fueron generosas y el sabor estuvo increíble. Sin duda volvería a pedir en La Brasa Rebelde.",
  },
  {
    id: "t3",
    name: "Nicolas",
    text: "Me encantó la comida, todo estaba muy rico y fresco. La atención fue excelente y el pedido llegó rápido. ¡Un lugar al que definitivamente volvería!",
  },
]

export type BusinessHour = {
  day: string
  hours: string
}

// Placeholders editables de horarios.
export const businessHours: BusinessHour[] = [
  { day: "Lunes", hours: "5 - 11 p.m" },
  { day: "Martes", hours: "5 - 11 p.m" },
  { day: "Miércoles", hours: "5 - 11 p.m" },
  { day: "Jueves", hours: "5 - 11 p.m" },
  { day: "Viernes", hours: "5 - 11 p.m" },
  { day: "Sábado", hours: "5 - 11 p.m" },
  { day: "Domingo", hours: "5 - 11 p.m" },
]

export const socialLinks = {
  instagram: restaurantConfig.instagram,
  facebook: restaurantConfig.facebook,
  tiktok: restaurantConfig.tiktok,
}

export const aboutContent = {
  title: "La historia de La Brasa Rebelde",
  paragraphs: [
    "Una experiencia gastronómica creada para disfrutar productos preparados con dedicación y buenos ingredientes.",
    "La Brasa Rebelde nació en Bucaramanga como un sueño familiar: llevar comida rápida hecha con el mismo cuidado de una comida casera. Empezamos preparando hamburguesas y perros a la parrilla para vecinos y amigos, cuidando cada detalle del pan, la carne y las salsas. Con el tiempo, esa receta de esfuerzo y buen sabor fue creciendo, y hoy seguimos con la misma esencia: cocinar como si cada pedido fuera para nuestra propia familia.",
  ],
}

// Utilidad para formatear precios en pesos colombianos.
export function formatPrice(value: number | null): string {
  if (value === null) return "Precio por confirmar"
  return "$" + value.toLocaleString("es-CO")
}