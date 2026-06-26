# Colombia Impresionante Studio

Sitio web profesional para Colombia Impresionante Studio.

## Stack
- **Framework:** Next.js 15 + TypeScript
- **Estilos:** Tailwind CSS + CSS Variables
- **Deploy:** Vercel
- **Fuentes:** Fraunces (serif) + DM Sans

## Cómo correr en local
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Cómo hacer deploy en Vercel

1. Sube este proyecto a GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/TU_USUARIO/colombia-impresionante-studio.git
git push -u origin main
```

2. Ve a vercel.com → "New Project" → importa el repo de GitHub
3. Vercel detecta Next.js automáticamente → clic en Deploy
4. ¡Listo! Tienes tu URL pública en segundos

## Cómo agregar imágenes reales
Coloca las imágenes en `/public/images/` con estos nombres exactos:
- `jardin-del-agua.jpg` — foto principal de Jardín del Agua
- `ruta-45.jpg` — foto de Ruta 45 Tours
- `motivacional.jpg` — foto del cliente motivacional

Coloca los logos en `/public/logos/`:
- `jardin-del-agua.png` — logo en PNG transparente
- `ruta-45.png` — logo en PNG transparente

## Cómo actualizar el número de WhatsApp
Busca `573000000000` en estos archivos y reemplaza con tu número real:
- `app/page.tsx` (línea 3)
- `app/components/PaquetesSection.tsx` (línea 3)

## Cómo actualizar precios o paquetes
Edita el archivo `app/data/paquetes.ts` — los cambios se reflejan automáticamente.

## Cómo agregar un nuevo caso de éxito
Edita el archivo `app/data/casos.ts` — agrega un nuevo objeto al array.
