import { collection, config, fields } from '@keystatic/core'

// Local mode: Keystatic reads and writes files straight to disk, so there is
// no login and no hosted backend. The editor only runs under `npm run dev`
// (see next.config.mjs), and posts are published by committing and pushing.
export default config({
  storage: { kind: 'local' },
  collections: {
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'content/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({
          label: 'Date',
          validation: { isRequired: true },
          defaultValue: { kind: 'today' },
        }),
        description: fields.text({
          label: 'Description',
          description:
            'Shown in the post list, search results and link previews.',
          multiline: true,
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description:
            'Drafts only show up in development, never in production.',
          defaultValue: true,
        }),
        content: fields.mdx({
          label: 'Content',
          options: {
            image: {
              directory: 'public/writing',
              publicPath: '/writing/',
            },
          },
        }),
      },
    }),
  },
})
