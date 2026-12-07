import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un .md por proyecto en es/ y en/ (mismo nombre de archivo en ambos idiomas)
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  // Es función para recibir image(): valida al compilar que la portada exista
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      contribution: z.string(),
      role: z.string(),
      stack: z.array(z.string()),
      cover: image(),
      // min(1): un alt vacío dejaría la imagen sin descripción para lectores de pantalla
      coverAlt: z.string().min(1),
      // Opcional: punto de anclaje del recorte; sin valor se usa 'left top'
      coverPosition: z.enum(['left top', 'center top']).optional(),
      repoUrl: z.url().optional(),
      demoUrl: z.url().optional(),
      videoUrl: z.url().optional(),
      team: z.boolean(),
      order: z.number(),
    }),
});

export const collections = { projects };
