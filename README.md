# Medicardon

Catálogo digital corporativo construido con React, Vite, TypeScript, Tailwind CSS 4, React Router, Motion y Lucide.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilación

```bash
npm run build
npm run preview
```

## Desplegar en Vercel

1. Importe el repositorio en Vercel.
2. Seleccione Vite como framework.
3. Mantenga `npm run build` como comando de compilación y `dist` como directorio de salida.
4. El archivo `vercel.json` permite cargar directamente las rutas internas de React Router.

## Mantenimiento

La configuración comercial está en `src/config/siteConfig.ts`. El catálogo público está en `src/data/catalog.json`. No importe `catalog.example.json` en la aplicación.

Para agregar un producto, agregue un objeto dentro de `products` de una subcategoría activa:

```json
{
  "id": "mi-producto",
  "slug": "mi-producto",
  "name": "Nombre autorizado del producto",
  "description": "Descripción autorizada.",
  "image": "https://ik.imagekit.io/cuenta/producto.webp",
  "imageAlt": "Fotografía del producto",
  "code": "REF-001",
  "brand": "Fabricante",
  "material": "Acero",
  "gallery": [],
  "specifications": [
    { "label": "Material", "value": "Dato autorizado" }
  ],
  "published": true
}
```

Los productos con `published: false` no aparecen en la web. Los slugs deben ser únicos y legibles. La aplicación valida IDs, slugs y campos obligatorios durante el desarrollo.

Cambie el logotipo sustituyendo `public/assets/medicardon-logo.png`. El encabezado incluye temporalmente un texto alternativo hasta que exista la imagen. Para cambiar el banner, modifique `heroImage` en `siteConfig.ts`. Para cambiar WhatsApp, correo o Instagram, modifique únicamente ese archivo.
