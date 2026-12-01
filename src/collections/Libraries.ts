import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A library in Ghent with one or more reading rooms.
export const Libraries: CollectionConfig = {
  slug: 'libraries',
  labels: { singular: 'Library', plural: 'Libraries' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'address', type: 'text' },
    { name: 'openingHours', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'rooms', type: 'join', collection: 'clinics', on: 'library' },
  ],
}
