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
<<<<<<< HEAD
  tagline: "SABOR SIN REGLAS",
  logo: "/food/logo.png", // Ruta a un logo si se desea (ej. "/logo.png"). Vacío = logotipo tipográfico.
  whatsapp: RESTAURANT_WHATSAPP_NUMBER,
  phone: "3242817131",
  address: "Carrera 27 # 34-18 ",
  neighborhood: "Cabecera del Llano - Bucaramanga",
  instagram: "https://instagram.com/labrasarebelde.fastfood",
=======
  tagline: "SABOR QUE ARDE",
  logo: "/food/logo.png", // Ruta a un logo si se desea (ej. "/logo.png"). Vacío = logotipo tipográfico.
  whatsapp: RESTAURANT_WHATSAPP_NUMBER,
  phone: "3242817131",
  address: "Carrera 30 # 12-45",
  neighborhood: "Barrio El Poblado - Girón",
  instagram: "https://instagram.com/labrasarebelde",
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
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
  { id: "tuberculos", name: "Papas Rebeldes", short: "Papas rebeldes", image: "/food/fries-1.png" },
  { id: "desgranados", name: "Maíces", short: "Maíces", image: "/food/desgranado.png" },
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
    id: "rebelde-crunch",
    name: "La Rebelde Crunch",
    category: "hamburguesas",
    description:
      "Carne de res madurada a la brasa, tocineta ahumada, doble queso cheddar, lechuga crespa, tomate, cebolla al gusto (natural, asada o caramelizada), salsa rebelde de la casa, pan artesanal de papa tostado en mantequilla.",
    price: 22000,
    image: "/food/burger-1.png",
  },
  {
    id: "llama-fuego",
    name: "La Llama de Fuego",
    category: "hamburguesas",
    description:
      "Carne de res a la parrilla, pollo desmechado en salsa picante ahumada, tocineta crocante, mezcla de quesos (cheddar y mozzarella), tomate, lechuga y cebolla al gusto, jalapeños encurtidos, pan artesanal de papa.",
    price: 21000,
    image: "/food/burger-2.png",
  },
  {
    id: "clasico-brasero",
    name: "El Clásico Brasero",
    category: "hamburguesas",
    description:
      "Carne de res al carbón, filete de pechuga a la parrilla con chimichurri de la casa, mermelada de cebolla morada, queso cheddar, tomate y lechuga, pan artesanal de papa tostado en mantequilla.",
    price: 16000,
    image: "/food/burger-1.png",
  },
  {
    id: "doble-candela",
    name: "La Doble Candela",
    category: "hamburguesas",
    description:
      "Doble carne de res jugosa a la brasa, doble queso cheddar, doble tocineta ahumada, cebolla al gusto (natural, asada o caramelizada), pepinillos agridulces, tomate, lechuga romana, pan artesanal de papa.",
    price: 19000,
    image: "/food/burger-3.png",
  },
  {
    id: "callejera",
    name: "La Callejera",
    category: "hamburguesas",
    description:
      "Carne de res a la brasa, queso cheddar, carne de cerdo desmechada en salsa BBQ, tajadas de plátano maduro, queso rallado, cebolla al gusto, tomate y lechuga, pan artesanal de papa.",
    price: 24000,
    image: "/food/burger-2.png",
  },
  {
    id: "enredada-bbq",
    name: "La Enredada BBQ",
    category: "hamburguesas",
    description:
      "Carne de res a la parrilla, chorizo ahumado caramelizado, queso apanado crocante, aros de cebolla crujiente, tomate y lechuga, pan artesanal de papa.",
    price: 22000,
    image: "/food/burger-3.png",
  },
  {
    id: "fogon-mayor",
    name: "Burguer del Fogón Mayor",
    category: "hamburguesas",
    description:
      "Carne Angus a la brasa, queso cheddar, queso crema tipo Philadelphia, doble tocineta ahumada, crocante de parmesano, pepinillos agridulces, aros de cebolla crujiente, tomate y lechuga, pan artesanal de papa.",
    price: 19000,
    image: "/food/hero-burger.png",
  },
  {
    id: "reina-brasa",
    name: "La Reina de la Brasa",
    category: "hamburguesas",
    description:
      "Carne de res a la parrilla, pechuga apanada crocante, crocante de parmesano, queso apanado, aros de cebolla crujiente, pepinillos agridulces, tomate y lechuga, pan artesanal de papa.",
    price: 25000,
    image: "/food/burger-2.png",
  },
  {
    id: "doble-rebeldia",
    name: "La Doble Rebeldía",
    category: "hamburguesas",
    description:
      "Carne Angus a la brasa, carne de cerdo desmechada en salsa ahumada, mezcla de quesos, aros de cebolla crujiente, crocante de parmesano, pimentón asado, queso crema tipo mascarpone, tomate y lechuga fresca, pan artesanal de papa.",
    price: 25000,
    image: "/food/burger-3.png",
  },

  // ---------------- PERROS ----------------
  {
    id: "criollo-ardiente",
    name: "El Criollo Ardiente",
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada tipo americana, cebolla al gusto (natural, crocante o caramelizada), pepinillos agridulces, papa ripio, queso rallado, queso fundido.",
    price: 14000,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-rancho",
    name: "Perro de Rancho",
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada, pollo desmechado bañado en salsa de la casa, pepinillos agridulces, cebolla al gusto (natural, caramelizada o crocante), queso fundido y tocineta.",
    price: 17500,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-fogon",
    name: "Perro del Fogón",
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada, carne de res desmechada, cebolla al gusto (natural, crocante o caramelizada), pepinillos agridulces, queso fundido y tocineta.",
    price: 18500,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-encendido",
    name: "Perro Encendido",
    category: "perros",
    description:
      "Pan artesanal, chorizo ahumado, cebolla al gusto (natural, crocante o caramelizada), queso rallado, pepinillos agridulces, mezcla de tocineta y maíz fundidos en queso mozzarella, aros de cebolla crujiente.",
    price: 19500,
    image: "/food/hotdog-2.png",
  },
  {
    id: "perro-casero",
    name: "Perro Casero",
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada, cebolla al gusto (natural, crocante o caramelizada), pepinillos agridulces, carne de res desmechada, plátano maduro frito en cuadritos, queso rallado, queso mozzarella fundido y aros de cebolla.",
    price: 22000,
    image: "/food/hotdog-1.png",
  },
  {
    id: "perro-monte",
    name: "Perro del Monte",
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada, cebolla al gusto (natural, crocante o caramelizada), pollo desmechado, carne de res desmechada, pepinillos agridulces, queso fundido y tocineta.",
    price: 22000,
    image: "/food/hotdog-2.png",
  },
  {
<<<<<<< HEAD
    id: "guardian-rebelde",
    name: "El Guardián Rebelde",
=======
    id: "guardian-brasa",
    name: "El Guardián de la Brasa",
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
    category: "perros",
    description:
      "Pan artesanal, salchicha ahumada, chorizo BBQ picante, cebolla al gusto (natural, caramelizada o crocante), tortillas de maíz picantes trituradas, chicharrón picante, pepinillos agridulces, queso fundido y aros de cebolla.",
    price: 21000,
    image: "/food/hotdog-2.png",
  },

  // ---------------- PAPAS REBELDES ----------------
  {
    id: "papas-salvajes",
    name: "Papas Salvajes",
    category: "tuberculos",
    description:
      "Papas a la francesa, salchicha ahumada, chorizo, pollo desmechado, cebolla opcional al gusto (asada, caramelizada o crocante), queso rallado y queso mozzarella fundido.",
    price: 24500,
    image: "/food/fries-1.png",
  },
  {
    id: "papas-finca",
    name: "Papas de la Finca",
    category: "tuberculos",
    description: "Salchicha ahumada, papas fritas crocantes, queso rallado y queso fundido.",
    price: 24500,
    image: "/food/fries-1.png",
  },
  {
    id: "salchipapa-rebelde",
    name: "Salchipapa Rebelde",
    category: "tuberculos",
    description: "Papas fritas crocantes, salchicha ahumada en trozos, queso rallado y salsas de la casa.",
    price: 25000,
    image: "/food/fries-2.png",
  },
  {
<<<<<<< HEAD
    id: "papas-rebeldes",
    name: "Papas Rebeldes",
=======
    id: "papas-casa",
    name: "Papas de la Casa",
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
    category: "tuberculos",
    description: "Papas a la francesa crocantes acompañadas de nuestras salsas artesanales.",
    price: 13000,
    image: "/food/fries-2.png",
  },
  {
    id: "choripapa-ardiente",
    name: "Choripapa Ardiente",
    category: "tuberculos",
    description:
      "Chorizo de cerdo ahumado, papas fritas crocantes, cebolla opcional al gusto (asada, caramelizada o crocante).",
    price: 15000,
    image: "/food/fries-2.png",
  },
  {
    id: "papas-fogon",
    name: "Papas del Fogón",
    category: "tuberculos",
    description:
      "Papas a la francesa, salchicha ahumada, chorizo, pollo desmechado, carne de res desmechada, cebolla opcional al gusto (asada, caramelizada o crocante), queso rallado y queso mozzarella fundido.",
    price: 23500,
    image: "/food/fries-1.png",
  },

  // ---------------- MAÍCES ----------------
  {
    id: "maiz-primavera",
    name: "Maíz de Primavera",
    category: "desgranados",
    description:
      "Maíz tierno desgranado, pollo desmechado, jamón, queso mozzarella fundido, queso rallado, acompañado de papas a la francesa.",
    price: 19000,
    image: "/food/desgranado.png",
  },
  {
    id: "maiz-verano",
    name: "Maíz de Verano",
    category: "desgranados",
    description:
      "Maíz tierno desgranado, pollo desmechado, jamón, queso mozzarella fundido, queso rallado, acompañado de papas a la francesa.",
    price: 22500,
    image: "/food/desgranado.png",
  },
  {
    id: "maiz-otono",
    name: "Maíz de Otoño",
    category: "desgranados",
    description:
      "Maíz tierno desgranado, salchicha tipo ranchera, pechuga a la plancha en cuadritos, carne de res a la plancha en cuadritos, queso fundido, queso rallado, acompañado de papas a la francesa.",
    price: 21500,
    image: "/food/desgranado.png",
  },
  {
    id: "maiz-invierno",
    name: "Maíz de Invierno",
    category: "desgranados",
    description:
      "Maíz tierno desgranado, camarones, pollo desmechado, tocineta, queso fundido, queso rallado, acompañado de papas a la francesa.",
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
    title: "Combo Doble Candela + Granizado",
    description:
      "Lleva La Doble Candela acompañada de un granizado natural del sabor que quieras y ahorra frente al precio individual.",
    price: "$24.900",
    date: "Válido de lunes a jueves",
    image: "/food/burger-3.png",
  },
  {
    id: "promo-2",
    title: "2x1 en Perros Clásicos",
    description:
      "Todos los miércoles, lleva 2 Perros de Rancho por el precio de 1. Ideal para compartir en familia.",
    price: "$17.500",
    date: "Solo los miércoles",
    image: "/food/hotdog-2.png",
  },
  {
    id: "promo-3",
    title: "Combo Choripapa + Gaseosa",
    description:
      "Choripapa Ardiente acompañada de una gaseosa personal 400 ml a un precio especial.",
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
    name: "Camilo",
    text: "Me encantaron las hamburguesas y lo mejor es lo rápido que llegan",
  },
  {
    id: "t2",
<<<<<<< HEAD
    name: "Sara",
=======
    name: "Valentina",
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
    text: "Excelente comida y muy buen servicio. Todo llegó caliente, las porciones fueron generosas y el sabor estuvo increíble. Sin duda volvería a pedir en La Brasa Rebelde.",
  },
  {
    id: "t3",
    name: "Andrés",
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
<<<<<<< HEAD
    "La Brasa Rebelde nació en Bucaramanga como un sueño familiar: llevar comida rápida hecha con el mismo cuidado de una comida casera. Empezamos preparando hamburguesas y perros a la parrilla para vecinos y amigos, cuidando cada detalle del pan, la carne y las salsas. Con el tiempo, esa receta de esfuerzo y buen sabor fue creciendo, y hoy seguimos con la misma esencia: cocinar como si cada pedido fuera para nuestra propia familia.",
=======
    "La Brasa Rebelde nació en Girón como un sueño familiar: llevar comida rápida hecha con el mismo cuidado de una comida casera. Empezamos preparando hamburguesas y perros a la parrilla para vecinos y amigos, cuidando cada detalle del pan, la carne y las salsas. Con el tiempo, esa receta de esfuerzo y buen sabor fue creciendo, y hoy seguimos con la misma esencia: cocinar como si cada pedido fuera para nuestra propia familia.",
>>>>>>> 755e4d5f0a0324e62b740ded3c9eb2ca94a36211
  ],
}

// Utilidad para formatear precios en pesos colombianos.
export function formatPrice(value: number | null): string {
  if (value === null) return "Precio por confirmar"
  return "$" + value.toLocaleString("es-CO")
}
