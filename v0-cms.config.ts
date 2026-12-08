import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    tour: defineCollection({
      label: 'Tour overview',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        introduction: fields.textarea(),
        reflection: fields.textarea(),
      }),
    }),
    journey: defineCollection({
      label: 'Tour days',
      body: false,
      titleField: 'title',
      schema: z.object({
        number: z.number(),
        title: z.string(),
        date: z.string(),
        theme: z.string(),
        description: fields.textarea(),
        image: fields.image(),
        visits: z.array(z.object({
          name: z.string(),
          address: z.string(),
          description: fields.textarea(),
          latitude: z.number(),
          longitude: z.number(),
          image: fields.image().optional(),
          photos: z.array(z.string()).optional(),
        })),
      }),
    }),
  },
})
