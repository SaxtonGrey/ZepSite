import {defineField, defineType} from 'sanity'

export const clip = defineType({
  name: 'clip',
  title: 'Clip',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'game',
      title: 'Game',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'mood', title: 'Mood / category', type: 'string'}),
    defineField({name: 'duration', title: 'Duration', type: 'string'}),
    defineField({name: 'publishedAt', title: 'Published at', type: 'datetime'}),
    defineField({name: 'thumbnail', title: 'Thumbnail', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'links',
      title: 'Platform links',
      type: 'object',
      fields: [
        defineField({name: 'youtube', title: 'YouTube', type: 'url'}),
        defineField({name: 'instagram', title: 'Instagram', type: 'url'}),
        defineField({name: 'tiktok', title: 'TikTok', type: 'url'}),
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Feature on homepage',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
