# Guía Rápida de Buenas Prácticas - Luxe Estate (Next.js)

## 🎨 1. Diseño y Paleta de Colores
- **Nordic (`#19322F`):** Encabezados, textos principales y elementos de alto contraste.
- **Mosque (`#006655`):** Botones de acción principales (CTA), enlaces y estados activos.
- **Hint of Green (`#D9ECC8`):** Fondos de tarjetas destacadas y badges de estado.
- **Clear Day (`#EEF6F6`):** Fondo general de la aplicación.
- **Tipografía:** Usar exclusivamente **SF Pro Display** o fallbacks sans-serif limpios.
- **Micro-interacciones:** Hover en tarjetas (`scale-[1.02]`), animaciones suaves y transiciones de sombra.

## ⚡ 2. Arquitectura Next.js (App Router)
- **Server Components (RSC) por defecto:** Usar para layout, páginas de detalle, listados de propiedades y vistas SEO.
- **Client Components (`'use client'`) aislados:** Limitar exclusivamente a componentes interactivos (botones, filtros, mapas, galerías y modales).
- **Dynamic Imports:** Cargar visores 3D, mapas e itinerarios con `next/dynamic` (`ssr: false`).
- **Caché y Revalidación:** Emplear ISR (`revalidate`) y `revalidateTag` al actualizar propiedades en Supabase.

## 🖼️ 3. Optimización de Imágenes (`next/image`)
- **Formatos:** Configurar soporte para AVIF y WebP en `next.config.ts`.
- **Priorización:** Usar `priority` solo en la imagen principal (Hero banner) de cada vista.
- **Efecto Blur:** Usar `placeholder="blur"` para prevenir saltos de diseño (CLS).
- **Responsividad:** Definir la propiedad `sizes` en cada imagen según el viewport.

## 🔍 4. Búsqueda, Filtros y Estado en URL
- **Sincronización con URL:** Guardar filtros en query params (`useSearchParams`) para permitir compartir búsquedas.
- **Filtros Clave:** Ubicación, rango de precios (slider), tipo de inmueble y número de recámaras/baños.
- **Optimización de Scroll:** Mantener posición de navegación al cambiar de página o aplicar filtros.

## 🚀 5. SEO y Redes Sociales
- **Metadata Dinámica:** Generar `title`, `description` e imágenes dinámicas por propiedad mediante `generateMetadata`.
- **Open Graph (OG):** Previsualizaciones atractivas con foto y precio al compartir en WhatsApp o redes.
- **Schema.org (JSON-LD):** Inyectar esquemas de `RealEstateListing`, `SingleFamilyResidence` y `Offer`.
- **Sitemap Dinámico:** Generar `app/sitemap.ts` actualizado automáticamente.

## 🔒 6. Base de Datos y Seguridad (Supabase)
- **RLS (Row Level Security):** Lectura pública para propiedades activas; edición solo para administradores.
- **Índices en Postgres:** Crear índices en campos frecuentemente buscados (`price`, `location`, `status`).
- **Validación con Zod:** Validar formularios de contacto y búsqueda con Zod y React Hook Form.

## 💡 7. Funcionalidades Recomendadas
- **Calculadora Hipotecaria:** Cálculo de mensualidad estimada en la vista de detalle.
- **Comparador de Propiedades:** Comparativa lado a lado (2 a 4 inmuebles).
- **Contacto Rápido:** Botón flotante de WhatsApp con mensaje pre-llenado con la referencia del inmueble.
- **Historial Reciente:** Guardado en `localStorage` de las últimas propiedades vistas.

## ✅ 8. Checklist de Verificación
- [ ] ¿Cumple con la paleta de colores oficial (Nordic, Mosque, Hint of Green, Clear Day)?
- [ ] ¿Los Client Components están aislados en las hojas del árbol?
- [ ] ¿Todas las imágenes usan `next/image` con `sizes` y `priority` adecuado?
- [ ] ¿Los filtros actualizan la URL correctamente?
- [ ] ¿Es 100% responsivo y fluido en móviles?
- [ ] ¿Contiene metadatos Open Graph y JSON-LD?
