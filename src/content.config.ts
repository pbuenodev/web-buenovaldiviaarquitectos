import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada obra es una carpeta `src/content/obras/<slug>/` con un `index.yaml` y sus fotos.
// El nombre de la carpeta es el identificador y el slug de la URL.
const obras = defineCollection({
  loader: glob({
    base: './src/content/obras',
    pattern: '*/index.{yaml,yml}',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: z.object({
    nombre: z.string().min(1),
    ciudad: z.string().min(1),
    ubicacion: z.string().min(1),
    categoria: z.enum(['casas', 'edificios', 'comercial', 'colegios']),
    orden: z.number().int(),
    // Texto breve bajo el título de la ficha (tipo, dirección y superficie). Sin él se muestra la ubicación.
    texto: z.string().trim().min(1).optional(),
    portada: z.string().min(1).optional(),
    // Un álbum sin fotos propias (el condominio) toma la portada de esta obra interna.
    portadaDe: z.string().min(1).optional(),
    // Slug de la obra en cuyo álbum va esta (un lote dentro de su condominio).
    album: z.string().min(1).optional(),
  }),
});

export const collections = { obras };
