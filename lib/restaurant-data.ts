/* ============================================================================
 *  CONFIGURACIÓN EDITABLE DE LA HAMBURGUESERÍA
 *  Cambia aquí el nombre, productos, precios, categorías y datos de contacto.
 * ========================================================================== */

// 👇 CAMBIA AQUÍ EL NOMBRE DE LA HAMBURGUESERÍA
export const RESTAURANT_NAME = "[NOMBRE DE LA HAMBURGUESERÍA]"

// Datos de contacto y redes (edítalos fácilmente)
export const CONTACT = {
  phone: "+57 300 000 0000",
  whatsapp: "573000000000", // solo números, con código de país (sin + ni espacios)
  address: "Calle 123 #45-67, Tu Ciudad",
  hours: "Lun a Dom · 12:00 pm – 11:00 pm",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  tiktok: "https://tiktok.com/",
}

export type Category =
  | "hamburguesas"
  | "combos"
  | "pollo"
  | "hotdogs"
  | "snacks"
  | "bebidas"
  | "postres"

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: Category
  tag?: "Popular" | "Nuevo" | "Favorito"
}

// Menú principal — LOS FAVORITOS DE LA CASA
export const PRODUCTS: Product[] = [
  {
    id: "classic-burger",
    name: "Classic Burger",
    description: "Hamburguesa de carne, queso cheddar, lechuga, tomate y salsa especial.",
    price: 18900,
    image: "/images/burger-classic.png",
    category: "hamburguesas",
    tag: "Popular",
  },
  {
    id: "bacon-burger",
    name: "Bacon Burger",
    description: "Hamburguesa de carne, doble queso, bacon crujiente y salsa BBQ.",
    price: 23900,
    image: "/images/burger-bacon.png",
    category: "hamburguesas",
    tag: "Favorito",
  },
  {
    id: "crispy-chicken",
    name: "Crispy Chicken",
    description: "Pollo crispy, queso, lechuga y salsa de la casa.",
    price: 21900,
    image: "/images/crispy-chicken.png",
    category: "pollo",
    tag: "Nuevo",
  },
  {
    id: "double-smash",
    name: "Double Smash",
    description: "Doble carne smash, doble queso cheddar y salsa especial.",
    price: 26900,
    image: "/images/double-smash.png",
    category: "hamburguesas",
    tag: "Popular",
  },
  {
    id: "bbq-burger",
    name: "BBQ Burger",
    description: "Carne, queso, bacon, cebolla caramelizada y salsa BBQ.",
    price: 24900,
    image: "/images/burger-bbq.png",
    category: "hamburguesas",
  },
  {
    id: "spicy-burger",
    name: "Spicy Burger",
    description: "Carne, queso, jalapeños y salsa picante.",
    price: 22900,
    image: "/images/burger-spicy.png",
    category: "hamburguesas",
    tag: "Nuevo",
  },
]

// Filtros del menú
export const MENU_FILTERS: { label: string; value: Category | "todos" }[] = [
  { label: "Todos", value: "todos" },
  { label: "Hamburguesas", value: "hamburguesas" },
  { label: "Combos", value: "combos" },
  { label: "Pollo", value: "pollo" },
  { label: "Snacks", value: "snacks" },
  { label: "Bebidas", value: "bebidas" },
]

// Categorías — ¿QUÉ SE TE ANTOJA?
export const CATEGORIES: { name: string; emoji: string; image: string }[] = [
  { name: "Hamburguesas", emoji: "🍔", image: "/images/burger-classic.png" },
  { name: "Combos", emoji: "🍟", image: "/images/combo.png" },
  { name: "Pollo", emoji: "🍗", image: "/images/crispy-chicken.png" },
  { name: "Hot Dogs", emoji: "🌭", image: "/images/hotdog.png" },
  { name: "Alitas", emoji: "🥓", image: "/images/wings.png" },
  { name: "Snacks", emoji: "🍟", image: "/images/nuggets.png" },
  { name: "Bebidas", emoji: "🥤", image: "/images/drinks.png" },
  { name: "Postres", emoji: "🍰", image: "/images/dessert.png" },
]

// Promociones — PROMOS QUE NO PUEDES DEJAR PASAR
export const PROMOS: {
  title: string
  description: string
  price: number
  image: string
  badge: string
}[] = [
  {
    title: "Combo Clásico",
    description: "Hamburguesa + papas + bebida",
    price: 29900,
    image: "/images/combo.png",
    badge: "Ahorra 20%",
  },
  {
    title: "2x1 Burgers",
    description: "Dos hamburguesas por precio especial",
    price: 32900,
    image: "/images/burger-bacon.png",
    badge: "Solo hoy",
  },
  {
    title: "Combo Amigos",
    description: "Ideal para compartir entre 3 o 4 personas",
    price: 74900,
    image: "/images/combo-amigos.png",
    badge: "El más pedido",
  },
]

// Galería visual
export const GALLERY: { image: string; alt: string }[] = [
  { image: "/images/burger-bbq.png", alt: "Hamburguesa BBQ" },
  { image: "/images/fries.png", alt: "Papas fritas crujientes" },
  { image: "/images/wings.png", alt: "Alitas de pollo" },
  { image: "/images/hotdog.png", alt: "Hot dog gourmet" },
  { image: "/images/drinks.png", alt: "Bebidas y malteadas" },
  { image: "/images/dessert.png", alt: "Postre de chocolate" },
]

// Testimonios — LO QUE DICEN NUESTROS CLIENTES
export const TESTIMONIALS: {
  name: string
  rating: number
  comment: string
  initials: string
}[] = [
  {
    name: "Camila Rodríguez",
    rating: 5,
    comment: "La mejor hamburguesa que he probado en la ciudad. La carne se siente fresca y el sabor es brutal.",
    initials: "CR",
  },
  {
    name: "Andrés Gómez",
    rating: 5,
    comment: "Pedí el Combo Amigos y quedamos encantados. Porciones enormes y todo llegó calientico.",
    initials: "AG",
  },
  {
    name: "Valentina Ruiz",
    rating: 5,
    comment: "El Crispy Chicken es adictivo. Además el servicio es súper rápido y amable.",
    initials: "VR",
  },
  {
    name: "Sebastián Torres",
    rating: 4,
    comment: "Ambiente moderno y hamburguesas de calidad premium. Ya soy cliente fijo.",
    initials: "ST",
  },
]

// Formatea precios en pesos (edita la moneda si lo necesitas)
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}
