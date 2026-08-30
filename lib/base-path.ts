// Ayuda a que las rutas de imágenes funcionen tanto en local (sin prefijo)
// como en GitHub Pages, donde el sitio vive en /Restaurante.
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""
  if (!path) return path
  // Evita duplicar el prefijo si ya viene incluido.
  if (basePath && path.startsWith(basePath)) return path
  return `${basePath}${path}`
}
