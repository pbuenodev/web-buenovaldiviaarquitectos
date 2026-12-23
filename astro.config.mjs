// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // La dirección pública llega por entorno; hace falta para las tarjetas al compartir.
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      // Esfuerzo AVIF 3 en vez del 4 de sharp: codifica unas 5 veces más rápido con el mismo peso y una diferencia de
      // calidad que no se ve a calidad 85. Sin esto el build desde cero pasa los 20 minutos de Cloudflare Pages.
      config: { avif: { effort: 3 } },
    },
  },
});
